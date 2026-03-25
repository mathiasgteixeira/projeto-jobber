import { LandingPage } from '@/features/landing'
import { RedirectIfAuth } from '@/guards'

export default function Home() {
  return (
    <RedirectIfAuth>
      <LandingPage />
    </RedirectIfAuth>
  )
}
