import { useCallback, useEffect, useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { OnboardingFlow } from '@/components/onboarding/OnboardingFlow'
import { SplashScreen } from '@/components/onboarding/SplashScreen'
import { DesktopDeviceFrame } from './DesktopDeviceFrame'
import { Footer } from './Footer'
import { MobileBottomBar } from './MobileBottomBar'
import { Navbar } from './Navbar'

export function Layout() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [showSplash, setShowSplash] = useState<boolean>(true)
  const [showOnboarding, setShowOnboarding] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  const handleSplashFinish = useCallback(() => {
    setShowSplash(false)
    setShowOnboarding(true)
  }, [])

  const handleOnboardingComplete = useCallback(() => {
    setShowOnboarding(false)
    if (pathname !== '/') {
      navigate('/', { replace: true })
    }
  }, [navigate, pathname])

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
