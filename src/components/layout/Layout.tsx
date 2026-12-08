import { useCallback, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { OnboardingFlow } from '@/components/onboarding/OnboardingFlow'
import { SplashScreen } from '@/components/onboarding/SplashScreen'
import { DesktopDeviceFrame } from './DesktopDeviceFrame'
import { Footer } from './Footer'
import { MobileBottomBar } from './MobileBottomBar'
import { Navbar } from './Navbar'

const ONBOARDING_STORAGE_KEY = 'shabnam_onboarding_seen'

export function Layout() {
  const { pathname } = useLocation()
  const [showSplash, setShowSplash] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return !localStorage.getItem(ONBOARDING_STORAGE_KEY)
  })
  const [showOnboarding, setShowOnboarding] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  const handleSplashFinish = useCallback(() => {
    setShowSplash(false)
    if (!localStorage.getItem(ONBOARDING_STORAGE_KEY)) {
      setShowOnboarding(true)
    }
  }, [])

  const handleOnboardingComplete = useCallback(() => {
    localStorage.setItem(ONBOARDING_STORAGE_KEY, 'true')
    setShowOnboarding(false)
  }, [])

  return (
    <DesktopDeviceFrame>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        {showSplash && <SplashScreen onFinish={handleSplashFinish} />}
        {!showSplash && showOnboarding && (
          <OnboardingFlow onComplete={handleOnboardingComplete} />
        )}
        <Navbar />
        <main className="flex-1 pb-24 md:pb-0">
          <Outlet />
        </main>
        <Footer />
        <MobileBottomBar />
      </div>
    </DesktopDeviceFrame>
  )
}
