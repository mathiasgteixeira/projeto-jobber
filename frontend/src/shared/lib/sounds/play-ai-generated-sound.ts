export function playAiGeneratedSound() {
  try {
    const ctx = new AudioContext()
    const now = ctx.currentTime

    const masterGain = ctx.createGain()
    masterGain.connect(ctx.destination)
    masterGain.gain.setValueAtTime(0.12, now)
    masterGain.gain.linearRampToValueAtTime(0, now + 1.2)

    const frequencies = [440, 554.37, 659.25, 880, 1108.73]
    const duration = 0.9

    frequencies.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq * 0.85, now + i * 0.08)
      osc.frequency.linearRampToValueAtTime(freq, now + i * 0.08 + 0.3)

      gain.gain.setValueAtTime(0, now + i * 0.08)
      gain.gain.linearRampToValueAtTime(0.3 - i * 0.04, now + i * 0.08 + 0.05)
      gain.gain.linearRampToValueAtTime(0, now + duration + 0.2)

      osc.connect(gain)
      gain.connect(masterGain)
      osc.start(now + i * 0.08)
      osc.stop(now + duration + 0.3)
    })
  } catch (error) {
    console.error(`Audio not available: ${error}`)
  }
}
