'use client'

import { Hero, Footer, Services, HowItWorks, AvailableServices } from '.'
import { ActionLabel } from '../../types'
import { useProtectedAction } from '../../hooks'

export function LandingPage() {
  const handleProtectedAction = useProtectedAction()

  const handleStartNow = () =>
    handleProtectedAction({ actionLabel: ActionLabel.START_NOW })

  const handleJoin = () =>
    handleProtectedAction({ actionLabel: ActionLabel.JOIN })

  return (
    <main>
      <Hero handleClick={handleJoin} />
      <Services />
      <HowItWorks />
      <AvailableServices />
      <Footer onStartNow={handleStartNow} />
    </main>
  )
}
