import { useState, useEffect, useRef } from 'react'
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import Header from './Header'
import ImmediateResources from './ImmediateResources'
import ResourceDetail from './ResourceDetail'
import CommunityStories from './CommunityStories'
import StoryDetail from './StoryDetail'
import SubmitForm from './SubmitForm'
import PolicyGaps from './PolicyGaps'
import DisabilityActivism from './DisabilityActivism'
import AccessibilityMap from './AccessibilityMap'
import ReportIssue from './ReportIssue'
import Sitemap from './Sitemap'
import Disclaimers from './Disclaimers'
import AccessibilityStatement from './AccessibilityStatement'
import About from './About'
import PrivacyPolicy from './PrivacyPolicy'
import Footer from './Footer'
import SectionNavigation from './SectionNavigation'
import { LanguageProvider } from './languageContext'
import { t } from './uiStrings'
import { useLanguage } from './languageContext'
import './App.css'
import './Header.css'
import './AccessibilityToolbar.css'

function ScrollToTop() {
  const { pathname } = useLocation()
  const previousPathname = useRef(pathname)

  useEffect(() => {
    window.scrollTo(0, 0)

    const routeChanged = previousPathname.current !== pathname
    previousPathname.current = pathname
    if (!routeChanged) return

    const pageContent = document.querySelector('.page-content')
    if (!pageContent) return

    const focusPageHeading = () => {
      const heading = pageContent.querySelector('main h1')
      if (!heading) return false

      if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1')
      heading.focus({ preventScroll: true })
      return true
    }

    if (focusPageHeading()) return

    const observer = new MutationObserver(() => {
      if (focusPageHeading()) observer.disconnect()
    })
    observer.observe(pageContent, { childList: true, subtree: true })

    return () => observer.disconnect()
  }, [pathname])
  return null
}

const seoPages = [
  {
    matches: (pathname) => pathname === '/',
    title: 'Toolkit for Disability Wellbeing in Bethlehem',
    description: 'Find disability resources, accessibility information, community stories, and advocacy support in Bethlehem, Pennsylvania with the Toolkit for Disability Wellbeing.',
  },
  {
    matches: (pathname) => pathname === '/resources',
    title: 'Disability Resources in Bethlehem, PA',
    description: 'Search local healthcare, legal, housing, and community resources for disabled people and families in Bethlehem, Pennsylvania.',
  },
  {
    matches: (pathname) => pathname.startsWith('/resources/'),
    title: 'Local Disability Resource Details in Bethlehem, PA',
    description: 'View details and contact information for a local disability support resource in Bethlehem, Pennsylvania.',
  },
  {
    matches: (pathname) => pathname === '/map',
    title: 'Accessibility Map of Bethlehem, PA',
    description: 'Explore and report accessible locations and barriers across Bethlehem, Pennsylvania with the community accessibility map.',
  },
  {
    matches: (pathname) => pathname === '/community-stories' || pathname.startsWith('/community-stories/'),
    title: 'Disability Community Stories in Bethlehem',
    description: 'Read lived experiences from disabled residents and their communities in Bethlehem, Pennsylvania.',
  },
  {
    matches: (pathname) => pathname === '/policy-gaps',
    title: 'Disability Policy and Service Gaps in Bethlehem',
    description: 'Learn about local disability access challenges, policy gaps, and recommendations for Bethlehem, Pennsylvania.',
  },
  {
    matches: (pathname) => pathname === '/disability-activism',
    title: 'Disability Advocacy in Bethlehem, PA',
    description: 'Explore disability rights, advocacy, and community-led work connected to Bethlehem, Pennsylvania.',
  },
  {
    matches: (pathname) => pathname === '/about',
    title: 'About the Toolkit for Disability Wellbeing in Bethlehem',
    description: 'Learn about the community-driven Toolkit for Disability Wellbeing and its work supporting disabled residents in Bethlehem, Pennsylvania.',
  },
  {
    matches: (pathname) => pathname === '/accessibility-statement',
    title: 'Accessibility Statement',
    description: 'Read the accessibility commitments and features of the Toolkit for Disability Wellbeing in Bethlehem.',
  },
]

function PageMetadata() {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = seoPages.find(({ matches }) => matches(pathname)) ?? {
      title: 'Toolkit for Disability Wellbeing in Bethlehem',
      description: 'Local disability resources, accessibility information, community stories, and advocacy in Bethlehem, Pennsylvania.',
    }
    const canonicalPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
    const canonicalUrl = new URL(canonicalPath, 'https://www.inclusivebethlehem.org').href

    document.title = page.title

    const updateMeta = (selector, attribute, value, content) => {
      let element = document.head.querySelector(selector)
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, value)
        document.head.appendChild(element)
      }
      element.setAttribute('content', content)
    }

    updateMeta('meta[name="description"]', 'name', 'description', page.description)
    updateMeta('meta[property="og:title"]', 'property', 'og:title', page.title)
    updateMeta('meta[property="og:description"]', 'property', 'og:description', page.description)
    updateMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl)
    updateMeta('meta[name="twitter:title"]', 'name', 'twitter:title', page.title)
    updateMeta('meta[name="twitter:description"]', 'name', 'twitter:description', page.description)

    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalUrl)
  }, [pathname])

  return null
}

function NotFoundPage() {
  const lang = useLanguage()

  return (
    <main className="container not-found-page" aria-labelledby="not-found-title">
      <header>
        <p className="not-found-eyebrow">{t(lang, 'pages.notFound.eyebrow')}</p>
        <h1 id="not-found-title">{t(lang, 'pages.notFound.title')}</h1>
      </header>

      <p className="subtitle">{t(lang, 'pages.notFound.subtitle')}</p>

      <div className="not-found-actions">
        <Link to="/" className="cta-band-button">{t(lang, 'pages.notFound.home')}</Link>
        <Link to="/sitemap" className="secondary-link">{t(lang, 'pages.notFound.sitemap')}</Link>
      </div>

      <p className="not-found-help">
        {t(lang, 'pages.notFound.helpBefore')}{' '}
        <Link to="/report-issue">{t(lang, 'pages.notFound.helpLink')}</Link>
        {` ${t(lang, 'pages.notFound.helpAfter')}`}
      </p>
    </main>
  )
}

function HomePage() {
  const lang = useLanguage()
  return (
    <main className="container">
      <header>
        <h1>{t(lang, 'home.title')}</h1>
      </header>

      <section className="homepage-grid">
        {/* Immediate Resources */}
        <Link
          to="/resources"
          style={{ textDecoration: 'none', color: 'inherit' }}
        >
          <div className="nav-card">
            <h2>{t(lang, 'home.cards.resourcesTitle')}</h2>
            <p>{t(lang, 'home.cards.resourcesBody')}</p>
          </div>
        </Link>

        {/* Community Stories */}
        <Link
          to="/community-stories"
          style={{ textDecoration: 'none', color: 'inherit' }}
        >
          <div className="nav-card">
            <h2>{t(lang, 'home.cards.storiesTitle')}</h2>
            <p>{t(lang, 'home.cards.storiesBody')}</p>
          </div>
        </Link>

        <Link
          to="/map"
          style={{ textDecoration: 'none', color: 'inherit' }}
        >
          <div className="nav-card">
            <h2>{t(lang, 'home.cards.mapTitle')}</h2>
            <p>{t(lang, 'home.cards.mapBody')}</p>
          </div>
        </Link>

        <Link
          to="/policy-gaps"
          style={{ textDecoration: 'none', color: 'inherit' }}
        >
          <div className="nav-card">
            <h2>{t(lang, 'home.cards.policyTitle')}</h2>
            <p>{t(lang, 'home.cards.policyBody')}</p>
          </div>
        </Link>

        <Link
          to="/disability-activism"
          style={{ textDecoration: 'none', color: 'inherit' }}
        >
          <div className="nav-card">
            <h2>{t(lang, 'home.cards.activismTitle')}</h2>
            <p>{t(lang, 'home.cards.activismBody')}</p>
          </div>
        </Link>

        <Link
          to="/submit"
          style={{ textDecoration: 'none', color: 'inherit' }}
        >
          <div className="nav-card">
            <h2>{t(lang, 'home.cards.submitTitle')}</h2>
            <p>{t(lang, 'home.cards.submitBody')}</p>
          </div>
        </Link>

        <Link
          to="/about"
          style={{ textDecoration: 'none', color: 'inherit' }}
        >
          <div className="nav-card">
            <h2>{t(lang, 'home.cards.aboutTitle')}</h2>
            <p>{t(lang, 'home.cards.aboutBody')}</p>
          </div>
        </Link>

        <Link
          to="/accessibility-statement"
          style={{ textDecoration: 'none', color: 'inherit' }}
        >
          <div className="nav-card">
            <h2>{t(lang, 'home.cards.accessibilityStatementTitle')}</h2>
            <p>{t(lang, 'home.cards.accessibilityStatementBody')}</p>
          </div>
        </Link>

        <Link
          to="/report-issue"
          style={{ textDecoration: 'none', color: 'inherit' }}
        >
          <div className="nav-card">
            <h2>{t(lang, 'home.cards.reportTitle')}</h2>
            <p>{t(lang, 'home.cards.reportBody')}</p>
          </div>
        </Link>
      </section>

      <section className="cta-band-group">
        <section className="cta-band">
          <p className="cta-band-text">{t(lang, 'home.cta.text')}</p>
          <Link to="/submit" className="cta-band-button">
            {t(lang, 'home.cta.button')}
          </Link>
        </section>

        <section className="cta-band">
          <p className="cta-band-text">{t(lang, 'home.reportCta.text')}</p>
          <Link to="/map?openReportForm=1" className="cta-band-button">
            {t(lang, 'home.reportCta.button')}
          </Link>
        </section>
      </section>

      {/* <footer>
        <p>
          Created in collaboration with Lehigh University and the Bethlehem
          community.
        </p>
      </footer> */}
    </main>
  )
}

function AccessibilityToolbar({
  textSize, setTextSize,
  highContrast, setHighContrast,
  underlineLinks, setUnderlineLinks,
  dyslexiaFont, setDyslexiaFont,
  reduceAnimations, setReduceAnimations,
  increaseSpacing, setIncreaseSpacing,
  onReset, open, onToggle,
  lang,
  triggerRef,
}) {
  const panelRef = useRef(null)
  const closeButtonRef = useRef(null)
  const [panelMounted, setPanelMounted] = useState(open)
  const [panelTop, setPanelTop] = useState(0)

  useEffect(() => {
    if (open) setPanelMounted(true)
  }, [open])

  useEffect(() => {
    if (!open) return

    const header = document.querySelector('.site-header')
    if (!header) return

    const updatePanelTop = () => {
      setPanelTop(Math.ceil(header.getBoundingClientRect().bottom))
    }

    updatePanelTop()
    const observer = new ResizeObserver(updatePanelTop)
    observer.observe(header)
    return () => observer.disconnect()
  }, [open])

  const sizes = [
    { id: 'smaller', label: t(lang, 'accessibilityPanel.textSizeSmaller'), description: t(lang, 'accessibilityPanel.textSizeSmaller') },
    { id: 'normal', label: t(lang, 'accessibilityPanel.textSizeDefault'), description: t(lang, 'accessibilityPanel.textSizeDefault') },
    { id: 'large', label: t(lang, 'accessibilityPanel.textSizeLarge'), description: t(lang, 'accessibilityPanel.textSizeLarge') },
    { id: 'xlarge', label: t(lang, 'accessibilityPanel.textSizeXLarge'), description: t(lang, 'accessibilityPanel.textSizeXLarge') },
  ]

  const contrastOptions = [
    { id: false, label: t(lang, 'accessibilityPanel.contrastDefault') },
    { id: true, label: t(lang, 'accessibilityPanel.contrastHigh') },
  ]

  const fontOptions = [
    { id: false, label: t(lang, 'accessibilityPanel.fontDefault') },
    { id: true, label: t(lang, 'accessibilityPanel.fontDyslexia') },
  ]

  useEffect(() => {
    if (!open) return

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onToggle()
      }
    }

    const handleFocusTrap = (e) => {
      if (e.key !== 'Tab' || !panelRef.current) return

      const focusable = [...panelRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )].filter((element) => !element.hasAttribute('disabled'))

      if (!focusable.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleEscape)
    document.addEventListener('keydown', handleFocusTrap)
    closeButtonRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.removeEventListener('keydown', handleFocusTrap)
      triggerRef?.current?.focus()
    }
  }, [open, onToggle, triggerRef])

  return (
    <>
      {(open || panelMounted) && (
        <>
          {open && <div className="accessibility-overlay" onClick={onToggle} aria-hidden="true" />}
          <aside
            id="accessibility-panel"
            ref={panelRef}
            className={`accessibility-panel ${open ? '' : 'is-closing'}`}
            style={{ '--accessibility-panel-top': `${panelTop}px` }}
            role="dialog"
            aria-modal="true"
            aria-hidden={!open}
            inert={!open}
            aria-labelledby="accessibility-panel-title"
            aria-label={t(lang, 'accessibilityPanel.title')}
            onAnimationEnd={(event) => {
              if (!open && event.target === event.currentTarget && event.animationName.startsWith('accessibility-panel-exit')) {
                setPanelMounted(false)
              }
            }}
          >
            <div className="panel-header">
              <h2 id="accessibility-panel-title" className="panel-title">{t(lang, 'accessibilityPanel.title')}</h2>
              <button
                ref={closeButtonRef}
                type="button"
                className="panel-close"
                onClick={onToggle}
                aria-label={t(lang, 'accessibilityPanel.close')}
              >
                ×
              </button>
            </div>

            <div className="panel-body">
              <section className="panel-section">
                <h3 className="panel-section-title">{t(lang, 'accessibilityPanel.textSize')}</h3>
                <div className="panel-option-row">
                  {sizes.map((size) => (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setTextSize(size.id)}
                      className={`panel-option-btn ${textSize === size.id ? 'active' : ''}`}
                      aria-pressed={textSize === size.id}
                      aria-label={size.description}
                    >
                      {size.label}
                    </button>
                  ))}
                </div>
              </section>

              <section className="panel-section">
                <h3 className="panel-section-title">{t(lang, 'accessibilityPanel.colorContrast')}</h3>
                <div className="panel-option-row">
                  {contrastOptions.map((opt) => (
                    <button
                      key={String(opt.id)}
                      type="button"
                      onClick={() => setHighContrast(opt.id)}
                      className={`panel-option-btn ${highContrast === opt.id ? 'active' : ''}`}
                      aria-pressed={highContrast === opt.id}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </section>

              <section className="panel-section">
                <h3 className="panel-section-title">{t(lang, 'accessibilityPanel.readingFont')}</h3>
                <div className="panel-option-row">
                  {fontOptions.map((opt) => (
                    <button
                      key={String(opt.id)}
                      type="button"
                      onClick={() => setDyslexiaFont(opt.id)}
                      className={`panel-option-btn ${dyslexiaFont === opt.id ? 'active' : ''}`}
                      aria-pressed={dyslexiaFont === opt.id}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <p className="panel-hint">{t(lang, 'accessibilityPanel.dyslexiaHint')}</p>
              </section>

              <section className="panel-section">
                <h3 className="panel-section-title">{t(lang, 'accessibilityPanel.motionLayout')}</h3>
                <div className="panel-toggles">
                  <label className="panel-toggle-row">
                    <span className="panel-toggle-label">{t(lang, 'accessibilityPanel.reduceAnimations')}</span>
                    <input
                      type="checkbox"
                      checked={reduceAnimations}
                      onChange={(e) => setReduceAnimations(e.target.checked)}
                    />
                  </label>
                  <label className="panel-toggle-row">
                    <span className="panel-toggle-label">{t(lang, 'accessibilityPanel.increaseSpacing')}</span>
                    <input
                      type="checkbox"
                      checked={increaseSpacing}
                      onChange={(e) => setIncreaseSpacing(e.target.checked)}
                    />
                  </label>
                  <label className="panel-toggle-row">
                    <span className="panel-toggle-label">{t(lang, 'accessibilityPanel.underlineLinks')}</span>
                    <input
                      type="checkbox"
                      checked={underlineLinks}
                      onChange={(e) => setUnderlineLinks(e.target.checked)}
                    />
                  </label>
                </div>
              </section>

              <div className="panel-footer">
                <button type="button" className="panel-reset-btn" onClick={onReset}>
                  {t(lang, 'accessibilityPanel.reset')}
                </button>
              </div>
            </div>
          </aside>
        </>
      )}
    </>
  )
}

function App() {
  const [textSize, setTextSize] = useState(() => localStorage.getItem('a11y_textSize') || 'normal')
  const [highContrast, setHighContrast] = useState(() => localStorage.getItem('a11y_highContrast') === 'true')
  const [underlineLinks, setUnderlineLinks] = useState(() => localStorage.getItem('a11y_underlineLinks') === 'true')
  const [dyslexiaFont, setDyslexiaFont] = useState(() => localStorage.getItem('a11y_dyslexiaFont') === 'true')
  const [reduceAnimations, setReduceAnimations] = useState(() => localStorage.getItem('a11y_reduceAnimations') === 'true')
  const [increaseSpacing, setIncreaseSpacing] = useState(() => localStorage.getItem('a11y_increaseSpacing') === 'true')

  useEffect(() => {
    const sizeMap = { smaller: '14px', normal: '16px', large: '18px', xlarge: '20px' }
    document.documentElement.style.fontSize = sizeMap[textSize] || '16px'
    localStorage.setItem('a11y_textSize', textSize)
  }, [textSize])

  useEffect(() => {
    if (highContrast) document.documentElement.classList.add('a11y-high-contrast')
    else document.documentElement.classList.remove('a11y-high-contrast')
    localStorage.setItem('a11y_highContrast', highContrast)
  }, [highContrast])

  useEffect(() => {
    if (underlineLinks) document.documentElement.classList.add('a11y-underline-links')
    else document.documentElement.classList.remove('a11y-underline-links')
    localStorage.setItem('a11y_underlineLinks', underlineLinks)
  }, [underlineLinks])

  useEffect(() => {
    if (dyslexiaFont) document.documentElement.classList.add('a11y-dyslexia-font')
    else document.documentElement.classList.remove('a11y-dyslexia-font')
    localStorage.setItem('a11y_dyslexiaFont', dyslexiaFont)
  }, [dyslexiaFont])

  useEffect(() => {
    if (reduceAnimations) document.documentElement.classList.add('a11y-reduce-motion')
    else document.documentElement.classList.remove('a11y-reduce-motion')
    localStorage.setItem('a11y_reduceAnimations', reduceAnimations)
  }, [reduceAnimations])

  useEffect(() => {
    if (increaseSpacing) document.documentElement.classList.add('a11y-increase-spacing')
    else document.documentElement.classList.remove('a11y-increase-spacing')
    localStorage.setItem('a11y_increaseSpacing', increaseSpacing)
  }, [increaseSpacing])

  const handleResetAccessibility = () => {
    setTextSize('normal')
    setHighContrast(false)
    setUnderlineLinks(false)
    setDyslexiaFont(false)
    setReduceAnimations(false)
    setIncreaseSpacing(false)
  }

  const [a11yOpen, setA11yOpen] = useState(false)
  const [language, setLanguage] = useState(() => localStorage.getItem('lang') || 'en')
  const accessibilityButtonRef = useRef(null)

  useEffect(() => {
    localStorage.setItem('lang', language)
    document.documentElement.lang = language
  }, [language])

  const handleAccessibilityToggle = () => {
    setA11yOpen((v) => {
      const next = !v
      if (!next) {
        setTimeout(() => accessibilityButtonRef.current?.focus(), 0)
      }
      return next
    })
  }

  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageMetadata />
      <div id="top-of-page" tabIndex="-1" />
      <Header
        onAccessibilityClick={handleAccessibilityToggle}
        accessibilityOpen={a11yOpen}
        reduceAnimations={reduceAnimations}
        language={language}
        onLanguageChange={setLanguage}
        accessibilityButtonRef={accessibilityButtonRef}
      />
      <AccessibilityToolbar
        textSize={textSize}
        setTextSize={setTextSize}
        highContrast={highContrast}
        setHighContrast={setHighContrast}
        underlineLinks={underlineLinks}
        setUnderlineLinks={setUnderlineLinks}
        dyslexiaFont={dyslexiaFont}
        setDyslexiaFont={setDyslexiaFont}
        reduceAnimations={reduceAnimations}
        setReduceAnimations={setReduceAnimations}
        increaseSpacing={increaseSpacing}
        setIncreaseSpacing={setIncreaseSpacing}
        onReset={handleResetAccessibility}
        open={a11yOpen}
        onToggle={handleAccessibilityToggle}
        lang={language}
        triggerRef={accessibilityButtonRef}
      />
      <LanguageProvider value={language}>
        <div id="main-content" className="page-content">
          <div id="page-content-start" tabIndex="-1" />
          <SectionNavigation>
          <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/resources/:resourceId" element={<ResourceDetail />} />
          <Route path="/resources" element={<ImmediateResources />} />
          <Route path="/map" element={<AccessibilityMap />} />
          <Route path="/community-stories" element={<CommunityStories />} />
          <Route path="/community-stories/:storyId" element={<StoryDetail />} />
          <Route path="/policy-gaps" element={<PolicyGaps />} />
          <Route path="/disability-activism" element={<DisabilityActivism />} />
          <Route path="/report-issue" element={<ReportIssue />} />
          <Route path="/submit" element={<SubmitForm />} />
          <Route path="/sitemap" element={<Sitemap />} />
          <Route path="/disclaimers" element={<Disclaimers />} />
          <Route path="/accessibility-statement" element={<AccessibilityStatement />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="*" element={<NotFoundPage />} />
          </Routes>
          </SectionNavigation>
        </div>
        <div className="container global-back-to-top">
          <a href="#top-of-page" className="global-back-to-top-link">
            {t(language, 'backToTop')}
          </a>
        </div>
        <Footer />
      </LanguageProvider>
    </BrowserRouter>
  )
}

export default App