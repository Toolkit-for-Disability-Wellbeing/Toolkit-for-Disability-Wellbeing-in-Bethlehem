import { useEffect, useState } from 'react'
import BackLink from './BackLink'
import { sanity } from './sanityClient'
import Breadcrumb from './Breadcrumb'
import { useLanguage } from './languageContext'
import { pickI18n } from './i18nUtils'
import { t } from './uiStrings'
import './DisabilityActivism.css'

const DISABILITY_ACTIVISM_QUERY = `*[_type == "disabilityActivismPage" && _id == "disabilityActivismPage"][0]{
  pageTitle,
  pageTitleI18n,
  subtitle,
  subtitleI18n,
  intro,
  introI18n,
  sections[]{
    title,
    titleI18n,
    content
    ,contentI18n
  },
  principlesSection{
    heading,
    headingI18n,
    intro,
    introI18n,
    principles[]{
      number,
      title,
      titleI18n,
      description,
      descriptionI18n
    }
  },
  externalLinks[]{
    label,
    url
  },
  sources[]{
    text,
    url
  }
}`

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/--+/g, '-')
    .trim()
}

export default function DisabilityActivism() {
  const lang = useLanguage()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setError(null)
        const result = await sanity.fetch(DISABILITY_ACTIVISM_QUERY)
        setData(result)
      } catch (err) {
        console.error(err)
        setError(err?.message || 'Failed to load content.')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) {
    return (
      <main className="container" id="main-content">
        <Breadcrumb />
        <p role="status" aria-live="polite" aria-atomic="true">{t(lang, 'pages.disabilityActivism.loading')}</p>
      </main>
    )
  }

  if (error) {
    return (
      <main className="container" id="main-content">
        <Breadcrumb />
        <div className="error-container">
          <p>{error}</p>
          <BackLink to="/">Back to Home</BackLink>
        </div>
      </main>
    )
  }

  const title = pickI18n(data?.pageTitleI18n, lang, data?.pageTitle) ?? 'Disability Activism'
  const subtitle = pickI18n(data?.subtitleI18n, lang, data?.subtitle) ?? ''
  const intro = pickI18n(data?.introI18n, lang, data?.intro) ?? ''
  const sections = data?.sections ?? []
  const principlesSection = data?.principlesSection ?? {}
  const principles = principlesSection?.principles ?? []
  const principlesHeading =
    pickI18n(principlesSection?.headingI18n, lang, principlesSection?.heading) ||
    'Ten Principles of Disability Justice'
  const principlesIntro = pickI18n(principlesSection?.introI18n, lang, principlesSection?.intro) ?? ''
  const externalLinks = data?.externalLinks ?? []
  const sources = data?.sources ?? []

  const tocItems = [
    ...sections.map((s) => {
      const sectionTitle = pickI18n(s?.titleI18n, lang, s?.title)
      return { title: sectionTitle, slug: slugify(sectionTitle) }
    }),
    ...(principles.length > 0 ? [{ title: principlesHeading, slug: 'ten-principles' }] : []),
    ...(externalLinks.length > 0 ? [{ title: 'Further Reading', slug: 'further-reading' }] : []),
    ...(sources.length > 0 ? [{ title: 'Sources', slug: 'sources' }] : []),
  ]


  return (
    <main className="container disability-activism" id="main-content">
      <Breadcrumb />
      <header className="disability-activism-header">
        <BackLink to="/">{t(lang, 'pages.disabilityActivism.backHome')}</BackLink>
        <h1>{title}</h1>
        {subtitle && <p className="subtitle">{subtitle}</p>}
        {intro && (
          <div className="intro">
            {intro.split('\n\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        )}
      </header>

      {tocItems.length > 0 && (
        <a className="content-entry-link" href={`#${tocItems[0].slug}`}>
          {lang === 'es' ? 'Continuar al contenido' : 'Continue to page content'}
        </a>
      )}

      {tocItems.length > 0 && (
        <nav className="disability-activism-toc" aria-labelledby="toc-heading">
          <h2 id="toc-heading">Jump to a Section</h2>
          <ul className="toc-list">
            {tocItems.map((item) => (
              <li key={item.slug}>
                <a href={`#${item.slug}`}>
                  <span>{item.title}</span>
                  <span className="toc-arrow" aria-hidden="true">↓</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="disability-activism-content">
        {sections.map((section, index) => (
          <article
            key={index}
            id={slugify(pickI18n(section?.titleI18n, lang, section?.title))}
            className="disability-activism-section"
            aria-labelledby={`heading-${slugify(pickI18n(section?.titleI18n, lang, section?.title))}`}
            tabIndex={-1}
          >
            <h2 id={`heading-${slugify(pickI18n(section?.titleI18n, lang, section?.title))}`}>
              {pickI18n(section?.titleI18n, lang, section?.title)}
            </h2>
            {pickI18n(section?.contentI18n, lang, section?.content) && (
              <div className="section-content">
                {pickI18n(section?.contentI18n, lang, section?.content).split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            )}
          </article>
        ))}

        {principles.length > 0 && (
          <article
            id="ten-principles"
            className="disability-activism-section principles-section"
            aria-labelledby="heading-ten-principles"
            tabIndex={-1}
          >
            <h2 id="heading-ten-principles">{principlesHeading}</h2>
            {principlesIntro && (
              <p className="principles-intro">{principlesIntro}</p>
            )}
            <ol className="principles-list">
              {principles
                .sort((a, b) => (a.number ?? 0) - (b.number ?? 0))
                .map((principle, index) => (
                  <li key={index} className="principle-item">
                    <strong>{pickI18n(principle?.titleI18n, lang, principle?.title)}</strong>
                    {pickI18n(principle?.descriptionI18n, lang, principle?.description) && (
                      <span className="principle-desc">
                        {pickI18n(principle?.descriptionI18n, lang, principle?.description)}
                      </span>
                    )}
                  </li>
                ))}
            </ol>
          </article>
        )}

        {externalLinks.length > 0 && (
          <article
            id="further-reading"
            className="disability-activism-section"
            aria-labelledby="heading-further-reading"
            tabIndex={-1}
          >
            <h2 id="heading-further-reading">{t(lang, 'pages.disabilityActivism.furtherReading')}</h2>
            <ul className="external-links-list">
              {externalLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="external-link"
                  >
                    {link.label || link.url}
                  </a>
                </li>
              ))}
            </ul>
          </article>
        )}

        {sources.length > 0 && (
          <a className="content-entry-link" href="#site-footer">
            {lang === 'es' ? 'Omitir fuentes e ir al pie de página' : 'Skip sources and go to footer'}
          </a>
        )}

        {sources.length > 0 && (
          <article
            id="sources"
            className="disability-activism-section sources-section"
            aria-labelledby="heading-sources"
          >
            <h2 id="heading-sources">{t(lang, 'pages.disabilityActivism.sources')}</h2>
            <ul className="sources-list">
              {sources.map((source, index) => (
                <li key={index}>
                  {source.url ? (
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="source-link"
                    >
                      {source.text || source.url}
                    </a>
                  ) : (
                    <span>{source.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </article>
        )}
      </div>

    </main>
  )
}
