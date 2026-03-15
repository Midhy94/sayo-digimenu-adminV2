import { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { MainLayout } from '@/components/layout/MainLayout'
import { ToastProvider } from '@/context/ToastContext'
import { useStore } from '@/store/useStore'
import { Dashboard } from '@/pages/Dashboard'
import { MenuLayoutPage } from '@/pages/MenuLayout'
import { BannerPage } from '@/pages/Banner'
import { StoryPage } from '@/pages/Story'
import { CategoriesPage } from '@/pages/Categories'
import { MenuItemsPage } from '@/pages/MenuItems'
import { FeaturedPage } from '@/pages/Featured'
import { FiltersPage } from '@/pages/Filters'
import { MediaPage } from '@/pages/Media'
import { SchedulingPage } from '@/pages/Scheduling'
import { TranslationsPage } from '@/pages/Translations'
import { SettingsPage } from '@/pages/Settings'

function getEffectiveTheme(mode: 'light' | 'dark' | 'system'): 'light' | 'dark' {
  if (mode === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }
  return mode
}

function ThemeSync() {
  const themeMode = useStore((s) => s.settings.theme_mode)
  useEffect(() => {
    const theme = getEffectiveTheme(themeMode)
    document.documentElement.dataset.theme = theme
  }, [themeMode])
  useEffect(() => {
    if (themeMode !== 'system') return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = () => {
      document.documentElement.dataset.theme = mq.matches ? 'dark' : 'light'
    }
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [themeMode])
  return null
}

function FaviconSync() {
  const faviconUrl = useStore((s) => s.settings.favicon_url)
  useEffect(() => {
    if (!faviconUrl) return
    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'icon'
      document.head.appendChild(link)
    }
    link.href = faviconUrl
    link.type = 'image/svg+xml'
  }, [faviconUrl])
  return null
}

function App() {
  return (
    <ToastProvider>
      <ThemeSync />
      <FaviconSync />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="menu-layout" element={<MenuLayoutPage />} />
            <Route path="banner" element={<BannerPage />} />
            <Route path="story" element={<StoryPage />} />
            <Route path="categories" element={<CategoriesPage />} />
            <Route path="menu-items" element={<MenuItemsPage />} />
            <Route path="featured" element={<FeaturedPage />} />
            <Route path="filters" element={<FiltersPage />} />
            <Route path="media" element={<MediaPage />} />
            <Route path="scheduling" element={<SchedulingPage />} />
            <Route path="translations" element={<TranslationsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  )
}

export default App
