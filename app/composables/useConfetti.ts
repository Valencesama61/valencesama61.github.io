// A counter is enough: ConfettiCanvas plays one burst each time it changes.
export function useConfetti() {
  const burst = useState('confetti-burst', () => 0)
  return { burst, celebrate: () => { burst.value += 1 } }
}
