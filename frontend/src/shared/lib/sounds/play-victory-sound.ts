export function playVictorySound() {
  try {
    const ctx = new AudioContext()
    const now = ctx.currentTime

    const notes = [523.25, 659.25, 783.99, 1046.5]
    const noteDuration = 0.16
    const totalDuration = notes.length * noteDuration + 0.25

    const gain = ctx.createGain()
    gain.connect(ctx.destination)
    gain.gain.setValueAtTime(0.18, now)
    gain.gain.linearRampToValueAtTime(0, now + totalDuration)

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      osc.type = 'sine'
      osc.frequency.value = freq
      osc.connect(gain)
      osc.start(now + i * noteDuration)
      osc.stop(now + totalDuration)
    })
  } catch (error) {
    console.error(`Audio not available: ${error}`)
  }
}
