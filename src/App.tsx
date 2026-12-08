import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { LanguageProvider } from '@/context/LanguageContext'
import { AboutPage } from '@/pages/AboutPage'
import { BookingPage } from '@/pages/BookingPage'
import { ContactPage } from '@/pages/ContactPage'
import { FaceScanPage } from '@/pages/FaceScanPage'
import { GalleryPage } from '@/pages/GalleryPage'
import { HomePage } from '@/pages/HomePage'
import { ProfilePage } from '@/pages/ProfilePage'
import { ServiceDetailPage } from '@/pages/ServiceDetailPage'
import { ServicesPage } from '@/pages/ServicesPage'
import { ShopPage } from '@/pages/ShopPage'
import { SkincarePage } from '@/pages/SkincarePage'

export function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/scan" element={<FaceScanPage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/skincare" element={<SkincarePage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/book" element={<BookingPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/menu" element={<Navigate to="/profile" replace />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  )
}

export default App
