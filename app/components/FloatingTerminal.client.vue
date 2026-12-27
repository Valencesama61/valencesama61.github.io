<script setup lang="ts">
import { profile } from '~/data/profile'
import { projects } from '~/data/projects'
import { skillGroups } from '~/data/skills'
import { computeAvoidPadding } from '~/utils/avoid'
import { runCommand } from '~/utils/terminal/commands'
import { completeCommand, needsArgument } from '~/utils/terminal/parse'
import type { LogPart, TerminalContext, Tone } from '~/utils/terminal/types'
import { cornerFromRect, placeTerminal } from '~/utils/terminalLayout'
import type { TerminalRect } from '~/utils/terminalLayout'

interface LogEntry {
  id: number
  parts: LogPart[]
  tone: Tone
}

const QUICK_COMMANDS = ['help', 'experience', 'projects', 'skills', 'contact', 'cv']
const SCROLL_SETTLE_MS = 120
const NAV_HEIGHT_PX = 64

const { t, setLocale } = useI18n()
const { isOpen, size, corner, open, close } = useTerminalState()
const localePath = useLocalePath()
const { celebrate } = useConfetti()
const { goTo } = useSectionScroll()
const mobile = useIsMobile()
const cv = useCv()

const term = useTemplateRef<HTMLElement>('term')
const log = useTemplateRef<HTMLElement>('log')
const input = useTemplateRef<HTMLInputElement>('input')
const launcher = useTemplateRef<HTMLButtonElement>('launcher')

const entries = ref<LogEntry[]>([])
const value = ref('')
const viewport = ref({ width: 1280, height: 800 })
// Set only while the window is being dragged; otherwise the window sits in its corner.
const dragRect = ref<TerminalRect | null>(null)

const visible = computed(() => isOpen.value && !mobile.value)
const rect = computed(() => dragRect.value ?? placeTerminal(corner.value, size.value, viewport.value))
const style = computed(() => ({
  left: `${rect.value.left}px`,
  top: `${rect.value.top}px`,
  width: `${rect.value.width}px`,
  height: `${rect.value.height}px`,
}))

let opener: Element | null = null
let nextId = 0
const history: string[] = []
let historyIndex = 0

function print(parts: LogPart | LogPart[], tone: Tone = 'text') {
  entries.value.push({ id: nextId++, parts: [parts].flat(), tone })
  void nextTick(() => {
    if (log.value) log.value.scrollTop = log.value.scrollHeight
  })
}

function downloadCv() {
  const link = document.createElement('a')
  link.href = cv.value.path
  link.download = cv.value.fileName
  link.click()
}

const context = computed<TerminalContext>(() => ({
  t: (key, params) => t(key, params ?? {}),
  projects: projects.map(({ id, name, tags, demo, repo, caseStudy }) => ({ id, name, tags, url: demo ?? repo, hasPage: caseStudy === true })),
  skillGroups: skillGroups.map(group => ({ label: t(`skills.groups.${group.id}`), items: group.items })),
  contact: { email: profile.email, location: profile.location, github: profile.github },
  print,
  goto: goTo,
  openProject: (id) => {
    void navigateTo(localePath({ name: 'projects-id', params: { id } }))
  },
  setLocale: (locale) => {
    void setLocale(locale).then(() => print(t('terminal.langSet'), 'muted'))
  },
  downloadCv,
  move: (target) => {
    dragRect.value = null
    corner.value = target
  },
  clear: () => { entries.value = [] },
  close,
  celebrate,
}))

function execute(command: string) {
  history.push(command)
  historyIndex = history.length
  runCommand(command, context.value)
}

function submit() {
  const command = value.value
  value.value = ''
  if (command.trim()) execute(command)
}

function onInputKeydown(event: KeyboardEvent) {
  if (event.key === 'Tab') {
    event.preventDefault()
    const matches = completeCommand(value.value, projects.map(p => p.id))
    const [only] = matches
    if (matches.length === 1 && only) value.value = needsArgument(only) ? `${only} ` : only
    else if (matches.length > 1) print(matches.join('  '), 'muted')
  }
  else if (event.key === 'ArrowUp') {
    event.preventDefault()
    if (historyIndex > 0) value.value = history[--historyIndex] ?? ''
  }
  else if (event.key === 'ArrowDown') {
    event.preventDefault()
    if (historyIndex < history.length - 1) {
      value.value = history[++historyIndex] ?? ''
    }
    else {
      historyIndex = history.length
      value.value = ''
    }
  }
  else if (event.key === 'Escape') {
    close()
  }
}

function onGlobalKeydown(event: KeyboardEvent) {
  const target = document.activeElement?.tagName
  if (event.key !== '`' || mobile.value || target === 'INPUT' || target === 'TEXTAREA') return
  event.preventDefault()
  if (isOpen.value) close()
  else open()
}

function toggleSize(target: 's' | 'l') {
  size.value = size.value === target ? 'm' : target
}

/* Dragging: the window follows the pointer, then snaps to the nearest corner. */
let dragOffset = { x: 0, y: 0 }

function onBarPointerDown(event: PointerEvent) {
  if ((event.target as HTMLElement).closest('button') || !term.value) return
  const box = term.value.getBoundingClientRect()
  dragOffset = { x: event.clientX - box.left, y: event.clientY - box.top }
  dragRect.value = { left: box.left, top: box.top, width: box.width, height: box.height }
  ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
}

function onBarPointerMove(event: PointerEvent) {
  const current = dragRect.value
  if (!current) return
  const left = Math.max(0, Math.min(viewport.value.width - current.width, event.clientX - dragOffset.x))
  const top = Math.max(0, Math.min(viewport.value.height - current.height, event.clientY - dragOffset.y))
  dragRect.value = { ...current, left, top }
  schedule()
}

function onBarPointerUp() {
  if (!dragRect.value) return
  corner.value = cornerFromRect(dragRect.value, viewport.value)
  dragRect.value = null
}

/* Avoidance: text that would run under the window gets right padding so it re-wraps. */
let frame = 0
let pulseUntil = 0
let moving = false
let settleTimer: ReturnType<typeof setTimeout> | undefined

function applyAvoidance() {
  const box = visible.value ? term.value?.getBoundingClientRect() : undefined
  for (const el of document.querySelectorAll<HTMLElement>('.avoid')) {
    const block = el.getBoundingClientRect()
    // Resizing a block already scrolled past would shift the text being read; it is updated once back in view.
    if (el.offsetParent !== null && block.bottom < NAV_HEIGHT_PX) continue
    const padding = box && el.offsetParent !== null ? computeAvoidPadding(block, box) : 0
    const next = padding > 0 ? `${Math.round(padding)}px` : ''
    if (el.style.paddingRight !== next) el.style.paddingRight = next
  }
}

function schedule() {
  if (frame) return
  frame = requestAnimationFrame(() => {
    frame = 0
    if (!moving) applyAvoidance()
    // Keep measuring while the window or the content is still animating.
    if (performance.now() < pulseUntil) schedule()
  })
}

function pulse(durationMs = 650) {
  pulseUntil = performance.now() + durationMs
  schedule()
}

// Padding changes block heights: applied mid-scroll, it would move the section being scrolled to.
function pulseWhenSettled() {
  moving = true
  clearTimeout(settleTimer)
  settleTimer = setTimeout(() => {
    moving = false
    pulse()
  }, SCROLL_SETTLE_MS)
}

function updateViewport() {
  viewport.value = { width: window.innerWidth, height: window.innerHeight }
}

watch([visible, rect], () => pulse())
watch(visible, async (isVisible) => {
  const focused = document.activeElement
  if (!isVisible) {
    // Closed with the shortcut while reading the page: the focus is already in the right place.
    if (focused !== document.body && !term.value?.contains(focused)) return
    await nextTick()
    const target = opener instanceof HTMLElement && opener.isConnected ? opener : launcher.value
    target?.focus({ preventScroll: true })
    return
  }
  opener = focused === document.body ? null : focused
  // An empty window gives no clue about what to type.
  if (!entries.value.length) runCommand('help', context.value)
  await nextTick()
  input.value?.focus({ preventScroll: true })
})

onMounted(() => {
  updateViewport()
  window.addEventListener('resize', updateViewport)
  window.addEventListener('scroll', pulseWhenSettled, { passive: true })
  window.addEventListener('keydown', onGlobalKeydown)

  // Page and language changes move blocks under the window. A page change may also scroll to a section.
  const page = document.getElementById('page')
  const observer = new MutationObserver(pulseWhenSettled)
  if (page) observer.observe(page, { childList: true, subtree: true })

  onBeforeUnmount(() => {
    observer.disconnect()
    window.removeEventListener('resize', updateViewport)
    clearTimeout(settleTimer)
    window.removeEventListener('scroll', pulseWhenSettled)
    window.removeEventListener('keydown', onGlobalKeydown)
    for (const el of document.querySelectorAll<HTMLElement>('.avoid')) el.style.paddingRight = ''
  })
})
</script>

<template>
  <div>
    <button v-if="!visible && !mobile" ref="launcher" class="launcher" type="button" aria-controls="terminal" @click="open">
      &gt;_ terminal
    </button>

    <div
      id="terminal"
      ref="term"
      class="term"
      :class="{ open: visible, dragging: dragRect !== null }"
      :style="style"
      role="dialog"
      aria-label="Terminal"
      aria-modal="false"
      :inert="!visible"
    >
      <div
        class="term-bar"
        @pointerdown="onBarPointerDown"
        @pointermove="onBarPointerMove"
        @pointerup="onBarPointerUp"
        @pointercancel="onBarPointerUp"
      >
        <button type="button" style="--dot: #ff5f56" :aria-label="$t('terminal.close')" @click="close" />
        <button type="button" style="--dot: #ffbd2e" :aria-label="$t('terminal.small')" @click="toggleSize('s')" />
        <button type="button" style="--dot: #27c93f" :aria-label="$t('terminal.big')" @click="toggleSize('l')" />
        <span>valence@portfolio: ~ {{ $t('terminal.dragHint') }}</span>
      </div>

      <div ref="log" class="term-log" role="log" aria-live="polite" tabindex="0" :aria-label="$t('terminal.log')">
        <div v-for="entry in entries" :key="entry.id" class="term-line" :class="entry.tone === 'text' ? '' : entry.tone">
          <template v-for="(part, i) in entry.parts" :key="i">
            <template v-if="typeof part === 'string'">
              {{ part }}
            </template>
            <a v-else-if="'href' in part" class="cmd-link" :href="part.href" target="_blank" rel="noopener">{{ part.label }}</a>
            <button v-else class="cmd-link" type="button" @click="execute(part.command)">
              {{ part.label }}
            </button>
          </template>
        </div>
      </div>

      <div class="chips">
        <button v-for="command in QUICK_COMMANDS" :key="command" class="chip" type="button" @click="execute(command)">
          {{ command }}
        </button>
      </div>

      <form class="term-form" autocomplete="off" @submit.prevent="submit">
        <label for="terminal-input">$</label>
        <input
          id="terminal-input"
          ref="input"
          v-model="value"
          class="term-input"
          type="text"
          autocapitalize="off"
          autocomplete="off"
          spellcheck="false"
          :placeholder="$t('terminal.placeholder')"
          @keydown="onInputKeydown"
        >
      </form>
    </div>
  </div>
</template>
