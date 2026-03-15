import type { AppState, Banner, StorySection, Settings, FilterTag, MenuSection } from '@/types'

const defaultBanner: Banner = {
  title: 'SAYO Digital Menu',
  subtitle: 'Pan Asian cuisine in Jubail',
  background_image: '',
  enabled: true,
}

const defaultStory: StorySection = {
  title: 'Our Story',
  description: 'SAYO is a name inspired by the initials of its visionary founders, and in Japanese, it beautifully means "Born at Night."',
  background_image: '',
}

const defaultSettings: Settings = {
  restaurant_name: 'SAYO Jubail',
  logo_url: '/assets/Logo_lgt_EN.svg',
  favicon_url: '/assets/Favicon.svg',
  theme_mode: 'light',
}

const defaultSections: MenuSection[] = [
  { id: 'sec-main', name_en: 'Main Menu', name_ar: 'القائمة الرئيسية', order: 0, visible: true },
  { id: 'sec-special', name_en: 'Special Menu', name_ar: 'قائمة خاصة', order: 1, visible: true },
]

const defaultFilters: FilterTag[] = [
  { id: 'f1', label_en: 'Chef Special', label_ar: 'طبق الشيف', type: 'badge', enabled: true, order: 0 },
  { id: 'f2', label_en: 'Popular', label_ar: 'الأكثر شعبية', type: 'badge', enabled: true, order: 1 },
  { id: 'f3', label_en: 'Recommended', label_ar: 'موصى به', type: 'badge', enabled: true, order: 2 },
  { id: 'f4', label_en: 'New Item', label_ar: 'صنف جديد', type: 'badge', enabled: true, order: 3 },
  { id: 'f5', label_en: 'Dairy', label_ar: 'ألبان', type: 'allergen', enabled: true, order: 4 },
  { id: 'f6', label_en: 'Nuts', label_ar: 'مكسرات', type: 'allergen', enabled: true, order: 5 },
  { id: 'f7', label_en: 'Gluten', label_ar: 'غلوتين', type: 'allergen', enabled: true, order: 6 },
  { id: 'f8', label_en: 'Honey', label_ar: 'عسل', type: 'allergen', enabled: true, order: 7 },
]

export const getInitialState = (): AppState => ({
  sections: defaultSections,
  categories: [],
  classifications: [],
  menuItems: [],
  banner: defaultBanner,
  story: defaultStory,
  filters: defaultFilters,
  media: [],
  settings: defaultSettings,
})
