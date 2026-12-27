import type { Corner, TerminalSize } from '~/utils/terminalLayout'

export function useTerminalState() {
  const isOpen = useState('terminal-open', () => false)
  const size = useState<TerminalSize>('terminal-size', () => 'm')
  const corner = useState<Corner>('terminal-corner', () => 'br')

  return {
    isOpen,
    size,
    corner,
    open: () => { isOpen.value = true },
    close: () => { isOpen.value = false },
    toggle: () => { isOpen.value = !isOpen.value },
  }
}
