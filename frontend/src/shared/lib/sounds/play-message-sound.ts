function playTone(frequencies: number[], volume: number, duration: number) {
  try {
    const ctx = new AudioContext()
    const now = ctx.currentTime

    const masterGain = ctx.createGain()
    masterGain.connect(ctx.destination)
    masterGain.gain.setValueAtTime(volume, now)
    masterGain.gain.linearRampToValueAtTime(0, now + duration)

    frequencies.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now + i * 0.08)

      gain.gain.setValueAtTime(0, now + i * 0.08)
      gain.gain.linearRampToValueAtTime(volume, now + i * 0.08 + 0.03)
      gain.gain.linearRampToValueAtTime(0, now + duration)

      osc.connect(gain)
      gain.connect(masterGain)
      osc.start(now + i * 0.08)
      osc.stop(now + duration + 0.1)
    })
  } catch (error) {
    console.error(`Audio not available: ${error}`)
  }
}

export function playMessageSentSound() {
  playTone([480, 620], 0.1, 0.25)
}

export function playMessageReceivedSound() {
  playTone([660, 520], 0.1, 0.3)
}
