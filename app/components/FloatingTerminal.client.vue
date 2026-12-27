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
const AUTO_OPEN_DELAY_MS = 900

const { t, setLocale } = useI18n()
const { isOpen, size, corner, open, close } = useTerminalState()
const { select, clear: clearProject } = useProjectSelection()
const { celebrate } = useConfetti()
const { goTo } = useSectionScroll()
const reduced = useReducedMotion()
const mobile = useIsMobile()
const cv = useCv()

const term = useTemplateRef<HTMLElement>('term')
const log = useTemplateRef<HTMLElement>('log')
const input = useTemplateRef<HTMLInputElement>('input')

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
  projects: projects.map(({ id, name, tags }) => ({ id, name, tags })),
  skillGroups: skillGroups.map(group => ({ label: t(`skills.groups.${group.id}`), items: group.items })),
  contact: { email: profile.email, location: profile.location, github: profile.github },
  print,
  goto: goTo,
  openProject: (id) => {
    select(id)
    void nextTick(() => goTo('projects'))
  },
  closeProject: clearProject,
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

function sleep(ms: number) {
  return new Promise<void>(resolve => setTimeout(resolve, ms))
}

// First visit: the window opens and types its own first command.
async function bootSequence() {
  open()
  await nextTick()
  input.value?.focus({ preventScroll: true })
  const command = 'help'
  if (!reduced.value) {
    for (let i = 1; i <= command.length; i++) {
      value.value = command.slice(0, i)
      await sleep(120)
    }
    await sleep(250)
  }
  value.value = ''
  execute(command)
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

function applyAvoidance() {
  const box = visible.value ? term.value?.getBoundingClientRect() : undefined
  for (const el of document.querySelectorAll<HTMLElement>('.avoid')) {
    const padding = box && el.offsetParent !== null ? computeAvoidPadding(el.getBoundingClientRect(), box) : 0
    const next = padding > 0 ? `${Math.round(padding)}px` : ''
    if (el.style.paddingRight !== next) el.style.paddingRight = next
  }
}

function schedule() {
  if (frame) return
  frame = requestAnimationFrame(() => {
    frame = 0
    applyAvoidance()
    // Keep measuring while the window or the content is still animating.
    if (performance.now() < pulseUntil) schedule()
  })
}

function pulse(durationMs = 650) {
  pulseUntil = performance.now() + durationMs
  schedule()
}

function updateViewport() {
  viewport.value = { width: window.innerWidth, height: window.innerHeight }
}

watch([visible, rect], () => pulse())
watch(visible, async (isVisible) => {
  if (!isVisible) return
  await nextTick()
  input.value?.focus({ preventScroll: true })
})

onMounted(() => {
  updateViewport()
  window.addEventListener('resize', updateViewport)
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('keydown', onGlobalKeydown)

  // Content changes (project detail, language switch) move blocks under the window.
  const main = document.querySelector('main')
  const observer = new MutationObserver(() => pulse())
  if (main) observer.observe(main, { childList: true, subtree: true })

  const bootTimer = mobile.value ? undefined : setTimeout(bootSequence, AUTO_OPEN_DELAY_MS)

  onBeforeUnmount(() => {
    clearTimeout(bootTimer)
    observer.disconnect()
    window.removeEventListener('resize', updateViewport)
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('keydown', onGlobalKeydown)
    for (const el of document.querySelectorAll<HTMLElement>('.avoid')) el.style.paddingRight = ''
  })
})
</script>

<template>
  <div>
    <button v-if="!visible && !mobile" class="launcher" type="button" aria-controls="terminal" @click="open">
      <span class="ping" />&gt;_ terminal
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
