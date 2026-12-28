import { useEffect } from 'react'
import { Navigate, Routes, Route, useLocation } from 'react-router'
import RootLayout from './components/ui/RootLayout'
import Home from './components/Home'
import About from './components/About'
import Projects from './components/Project'
import Contact from './components/Contact'
import CyberDiary from './components/CyberDiary'
import DiaryEntryPage from './components/DiaryEntryPage'
import OwaspTop10 from './components/OWASP'
import VisitorMap from './components/VisitorMap'
import VisitorRiskAssessment from './components/VisitorRiskAssessment'
import NotFound from './components/NotFound'
import AppSecHomelab from './components/Projects/AppSecHomelab'
import SecureAzureLandingZone from './components/Projects/SecureAzureLandingZone'
import PersonalOps from './components/Projects/PersonalOps'
import GrcAssessor from './components/Projects/GrcAssessor'
import SecureExpenseClaims from './components/Projects/SecureExpenseClaims'
import Detour from './components/Projects/Detour'
import FlightTracker from './components/Projects/FlightTracker'
import NewsDashboard from './components/Projects/NewsDashboard'
import FinanceTracker from './components/Projects/FinanceTracker'
import PortfolioSite from './components/Projects/PortfolioSite'
import PlayMode from './components/Play/PlayMode'
import { metaFor } from './pageMeta'

// The router itself is in main.tsx (browser) and prerender.tsx (build).
function App() {
  const { pathname, search } = useLocation()

  useEffect(() => {
    document.title =
      metaFor(pathname, search)?.title ?? 'Page not found · Charles Goodsir'
  }, [pathname, search])

  return (
    <Routes>
      <Route path="play" element={<PlayMode />} />
      <Route element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="experience" element={<Navigate to="/about" replace />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/appsec-homelab" element={<AppSecHomelab />} />
        <Route
          path="projects/secure-azure-landing-zone"
          element={<SecureAzureLandingZone />}
        />
        <Route
          path="projects/secure-expense-claims"
          element={<SecureExpenseClaims />}
        />
        <Route path="projects/personal-ops" element={<PersonalOps />} />
        <Route path="projects/grc" element={<GrcAssessor />} />
        <Route path="projects/detour" element={<Detour />} />
        <Route path="projects/finance-tracker" element={<FinanceTracker />} />
        <Route path="projects/flight-tracker" element={<FlightTracker />} />
        <Route path="projects/news-dashboard" element={<NewsDashboard />} />
        <Route path="projects/portfolio" element={<PortfolioSite />} />
        <Route path="diary" element={<CyberDiary />} />
        <Route path="diary/:entryId" element={<DiaryEntryPage />} />
        <Route path="owasp" element={<OwaspTop10 />} />
        <Route path="owasp/:riskId" element={<OwaspTop10 />} />
        <Route path="visitors" element={<VisitorMap />} />
        <Route
          path="visitors/risk-assessment"
          element={<VisitorRiskAssessment />}
        />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
