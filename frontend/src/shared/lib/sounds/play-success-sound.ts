export function playSuccessSound() {
  try {
    const ctx = new AudioContext()
    const now = ctx.currentTime

    const notes = [523.25, 659.25, 783.99]
    const noteDuration = 0.12
    const gain = ctx.createGain()
    gain.connect(ctx.destination)
    gain.gain.setValueAtTime(0.15, now)
    gain.gain.linearRampToValueAtTime(
      0,
      now + notes.length * noteDuration + 0.1
    )

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      osc.type = 'sine'
      osc.frequency.value = freq
      osc.connect(gain)
      osc.start(now + i * noteDuration)
      osc.stop(now + i * noteDuration + noteDuration + 0.05)
    })
  } catch (error) {
    console.error(`Audio not available: ${error}`)
  }
}
