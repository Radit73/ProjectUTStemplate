import { useEffect, useMemo, useState } from 'react'
import { Navigate, Outlet, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Sidebar from './components/Sidebar.jsx'
import ButtonShowcase from './components/ButtonShowcase.jsx'
import FontShowcase from './components/FontShowcase.jsx'
import ColorShowcase from './components/ColorShowcase.jsx'
import LoadingShowcase from './components/LoadingShowcase.jsx'
import ChartShowcase from './components/ChartShowcase.jsx'
import LayoutShowcase from './components/LayoutShowcase.jsx'
import TableShowcase from './components/TableShowcase.jsx'
import InputShowcase from './components/InputShowcase.jsx'
import AlertShowcase from './components/AlertShowcase.jsx'
import StepperTabShowcase from './components/StepperTabShowcase.jsx'
import IconShowcase from './components/IconShowcase.jsx'
import Home from './pages/Home.jsx'
import Profile from './pages/Profile.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Setting from './pages/Setting.jsx'
import Faq from './pages/Faq.jsx'

function EmptyState({ message }) {
  return (
    <div className="empty-state">
      <p>{message ?? 'Tidak ada konten untuk halaman ini. Mulai tambahkan informasi sesuai kebutuhan Anda.'}</p>
    </div>
  )
}

const SIDEBAR_ITEMS_CONFIG = [
  {
    id: 'dashboard',
    labelKey: 'app.sidebar.dashboard.label',
    descriptionKey: 'app.sidebar.dashboard.description',
    path: 'dashboard',
    labelOverride: 'Dashboard',
    descriptionOverride: 'Pantau catatan tanpa tenggat yang dibagikan seluruh pengguna.',
    element: <Dashboard />,
  },
  {
    id: 'beranda',
    labelKey: 'app.sidebar.home.label',
    descriptionKey: 'app.sidebar.home.description',
    path: 'beranda',
    labelOverride: 'Beranda',
    descriptionOverride: 'Akses autentikasi, catatan pribadi, dan posting catatan baru.',
    element: <Home />,
  },
  {
    id: 'profile',
    labelKey: 'app.sidebar.profile.label',
    descriptionKey: 'app.sidebar.profile.description',
    path: 'profile',
    labelOverride: 'Profil',
    descriptionOverride: 'Lihat statistik posting Catatan pribadi Anda.',
    element: <Profile />,
  },
  {
    id: 'setting',
    labelKey: 'app.sidebar.setting.label',
    descriptionKey: 'app.sidebar.setting.description',
    path: 'setting',
    labelOverride: 'Pengaturan',
    descriptionOverride: 'Kelola bahasa antarmuka dan preferensi akun Catatan.',
    element: <Setting />,
  },
  {
    id: 'faq',
    labelKey: 'app.sidebar.faq.label',
    descriptionKey: 'app.sidebar.faq.description',
    path: 'faq',
    labelOverride: 'FAQ',
    descriptionOverride: 'Petunjuk dan pertanyaan umum seputar Catatan.',
    element: <Faq />,
  },
]

const COMPONENT_PAGES_CONFIG = [
  {
    id: 'button',
    labelKey: 'app.components.button.label',
    descriptionKey: 'app.components.button.description',
    path: 'components/button',
    element: <ButtonShowcase />,
  },
  {
    id: 'font',
    labelKey: 'app.components.font.label',
    descriptionKey: 'app.components.font.description',
    path: 'components/font',
    element: <FontShowcase />,
  },
  {
    id: 'color',
    labelKey: 'app.components.color.label',
    descriptionKey: 'app.components.color.description',
    path: 'components/color',
    element: <ColorShowcase />,
  },
  {
    id: 'loading',
    labelKey: 'app.components.loading.label',
    descriptionKey: 'app.components.loading.description',
    path: 'components/loading',
    element: <LoadingShowcase />,
  },
  {
    id: 'chart',
    labelKey: 'app.components.chart.label',
    descriptionKey: 'app.components.chart.description',
    path: 'components/chart',
    element: <ChartShowcase />,
  },
  {
    id: 'alert',
    labelKey: 'app.components.alert.label',
    descriptionKey: 'app.components.alert.description',
    path: 'components/alert',
    element: <AlertShowcase />,
  },
  {
    id: 'layout',
    labelKey: 'app.components.layout.label',
    descriptionKey: 'app.components.layout.description',
    path: 'components/layout',
    element: <LayoutShowcase />,
  },
  {
    id: 'input',
    labelKey: 'app.components.input.label',
    descriptionKey: 'app.components.input.description',
    path: 'components/input',
    element: <InputShowcase />,
  },
  {
    id: 'table',
    labelKey: 'app.components.table.label',
    descriptionKey: 'app.components.table.description',
    path: 'components/table',
    element: <TableShowcase />,
  },
  {
    id: 'stepper-tabs',
    labelKey: 'app.components.stepperTabs.label',
    descriptionKey: 'app.components.stepperTabs.description',
    path: 'components/stepper-tabs',
    element: <StepperTabShowcase />,
  },
  {
    id: 'icon',
    labelKey: 'app.components.icon.label',
    descriptionKey: 'app.components.icon.description',
    path: 'components/icon',
    element: <IconShowcase />,
  },
]

const ROUTE_CONFIG = [...SIDEBAR_ITEMS_CONFIG, ...COMPONENT_PAGES_CONFIG]
const DEFAULT_ROUTE = SIDEBAR_ITEMS_CONFIG[0]
const DEFAULT_ROUTE_PATH = DEFAULT_ROUTE.path

const SIDEBAR_LABELS = {
  title: 'Diary Template',
  closeAria: 'Close menu',
  navAria: 'Main navigation',
  dropdownLabel: 'Component Presets',
}

// =========================
// Fallback i18n helper
// =========================
const prettyFromKey = (key) => {
  const parts = String(key).split('.')
  const base = parts[parts.length - 2] || key // e.g. 'dashboard', 'stepperTabs'
  return String(base)
    .replace(/[-_]/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

const tx = (t, key) => {
  const defaultValue = prettyFromKey(key)
  return t(key, { defaultValue }) ?? defaultValue
}

function ShellLayout() {
  const { t, i18n } = useTranslation()
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setSidebarOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const SCROLL_TRIGGER = 200
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > SCROLL_TRIGGER)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const sidebarItems = useMemo(
    () =>
      SIDEBAR_ITEMS_CONFIG.map((item) => ({
        ...item,
        label: item.labelOverride ?? tx(t, item.labelKey),
        description: item.descriptionOverride ?? tx(t, item.descriptionKey),
      })),
    [t, i18n.language],
  )

  const componentPages = useMemo(
    () =>
      COMPONENT_PAGES_CONFIG.map((item) => ({
        ...item,
        label: tx(t, item.labelKey),
        description: tx(t, item.descriptionKey),
      })),
    [t, i18n.language],
  )

  const translatedRoutes = useMemo(() => [...sidebarItems, ...componentPages], [sidebarItems, componentPages])

  const defaultRoute =
    translatedRoutes.find((route) => route.id === DEFAULT_ROUTE.id) ?? translatedRoutes[0]

  const activePage = useMemo(() => {
    const normalizedPath = location.pathname.replace(/^\/+/g, '') || DEFAULT_ROUTE_PATH
    return translatedRoutes.find((route) => route.path === normalizedPath) ?? defaultRoute
  }, [location.pathname, translatedRoutes, defaultRoute])

  const dropdownOptions = useMemo(
    () => componentPages.map((page) => ({ label: page.label, value: page.path })),
    [componentPages, i18n.language],
  )

  // navigate tetap nyambung ke HashRouter
  const goTo = (path) => {
    const normalized = path?.startsWith('/') ? path : `/${path}`
    navigate(normalized)
    setSidebarOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app-shell">
      <Sidebar
        items={sidebarItems}
        activeItem={activePage?.id}
        onSelect={(id) => {
          const target = translatedRoutes.find((route) => route.id === id)
          if (target) {
            goTo(target.path)
          }
        }}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        title={SIDEBAR_LABELS.title}
        closeAria={SIDEBAR_LABELS.closeAria}
        navAria={SIDEBAR_LABELS.navAria}
        dropdownLabel={SIDEBAR_LABELS.dropdownLabel}
        dropdownOptions={dropdownOptions}
        onDropdownSelect={goTo}
      />

      <div className="content-area">
        <header className="topbar">
          <button
            type="button"
            className="sidebar-toggle"
            onClick={() => setSidebarOpen(true)}
            aria-label={tx(t, 'app.sidebar.openAria')}
          >
            {'\u2630'}
          </button>
        </header>

        <main className="page-content" role="main">
          <h1>{activePage?.label}</h1>
          <p>{activePage?.description}</p>
          <Outlet />
        </main>

        {showScrollTop && (
          <button
            type="button"
            className="scroll-top-button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label={tx(t, 'app.scrollTopAria')}
          >
            {'\u2191'}
          </button>
        )}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<ShellLayout />}>
        <Route index element={<Navigate to={DEFAULT_ROUTE_PATH} replace />} />
        {ROUTE_CONFIG.map((config) => (
          <Route key={config.path} path={config.path} element={config.element} />
        ))}
        <Route path="*" element={<Navigate to={DEFAULT_ROUTE_PATH} replace />} />
      </Route>
    </Routes>
  )
}
