import { useEffect, useState, useCallback, useRef } from 'react'
import { useParams, Link } from 'react-router-dom'
import BackLink from './BackLink'
import { sanity } from './sanityClient'
import Breadcrumb from './Breadcrumb'
import ResourceComments from './ResourceComments'
import WasThisHelpful from './WasThisHelpful'
import { useLanguage } from './languageContext'
import { pickI18n } from './i18nUtils'
import { t, tFormat } from './uiStrings'
import './ResourceDetail.css'

const CATEGORY_LABELS = {
  'legal-aid': 'Legal Aid',
  'community-organizations': 'Community Organizations',
  'mutual-aid-support': 'Mutual Aid Support',
  'collaborative-support': 'Collaborative Support',
  'mental-health-support': 'Mental Health Support',
  'employment-support': 'Employment Support',
  'food-access-and-housing-support': 'Food Access and Housing Support',
  'healthcare-support': 'Healthcare Support',
  'transportation-services': 'Transportation Services',
  'multilingual-support': 'Multilingual Support',
  general: 'General',
}

const CATEGORY_LABELS_ES = {
  'legal-aid': 'Asistencia legal',
  'community-organizations': 'Organizaciones comunitarias',
  'mutual-aid-support': 'Apoyo de ayuda mutua',
  'collaborative-support': 'Apoyo colaborativo',
  'mental-health-support': 'Apoyo de salud mental',
  'employment-support': 'Apoyo al empleo',
  'food-access-and-housing-support': 'Apoyo de vivienda y acceso a alimentos',
  'healthcare-support': 'Apoyo de atención médica',
  'transportation-services': 'Servicios de transporte',
  'multilingual-support': 'Soporte multilingüe',
  general: 'General',
}

function getCategoryLabel(value, lang = 'en') {
  if (lang === 'es') {
    return CATEGORY_LABELS_ES[value] || CATEGORY_LABELS[value] || value || 'General'
  }
  return CATEGORY_LABELS[value] || value || 'General'
}

function ResourceDetail() {
  const { resourceId } = useParams()
  const lang = useLanguage()
  const [resource, setResource] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const openLightbox = useCallback((index) => setLightboxIndex(index), [])
  const closeLightbox = useCallback(() => setLightboxIndex(null), [])
  const galleryLengthRef = useRef(0)

  useEffect(() => {
    const fetchResource = async () => {
      try {
        const data = await sanity.fetch(
          `*[_type == "resource" && _id == $resourceId][0]{
            _id,
            title,
            titleI18n,
            category,
            description,
            descriptionI18n,
            url,
            isFree,
            isChildSpecific,
            helpfulCount,
            notHelpfulCount,
            contactEmail,
            contactPhone,
            address{
              street,
              city,
              state,
              zipCode
            },
            image{
              asset->{ url },
              alt
            },
            coverImage{
              asset->{ url },
              alt
            },
            gallery[]{
              asset->{ url },
              alt,
              caption
            }
          }`,
          { resourceId }
        )

        if (!data) {
          setError('Resource not found')
        } else {
          setResource(data)
        }
      } catch (err) {
        console.error('Error fetching resource:', err)
        setError('Failed to load resource')
      } finally {
        setLoading(false)
      }
    }

    fetchResource()
  }, [resourceId])

  useEffect(() => {
    const handleKey = (e) => {
      if (lightboxIndex == null) return
      const len = galleryLengthRef.current
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') setLightboxIndex((i) => (i <= 0 ? len - 1 : i - 1))
      if (e.key === 'ArrowRight') setLightboxIndex((i) => (i >= len - 1 ? 0 : i + 1))
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxIndex, closeLightbox])

  useEffect(() => {
    if (lightboxIndex != null) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [lightboxIndex])

  if (loading) {
    return (
      <main className="container">
        <Breadcrumb />
        <p role="status" aria-live="polite" aria-atomic="true">Loading resource...</p>
      </main>
    )
  }

  if (error || !resource) {
    return (
      <main className="container">
        <Breadcrumb />
        <div className="error-container">
          <p>{error || 'Resource not found'}</p>
          <BackLink to="/resources">Back to Immediate Resources</BackLink>
        </div>
      </main>
    )
  }

  const heroImage =
    resource.coverImage?.asset?.url ||
    resource.image?.asset?.url ||
    (resource.gallery?.[0]?.asset?.url ?? null)

  const galleryImages = resource.gallery?.filter((img) => img?.asset?.url) ?? []
  const showGallerySeparately = galleryImages.length > 1 || (galleryImages.length === 1 && heroImage !== galleryImages[0]?.asset?.url)
  const displayGalleryImages = showGallerySeparately
    ? galleryImages.filter((img) => heroImage !== img?.asset?.url)
    : []

  galleryLengthRef.current = displayGalleryImages.length
  const galleryLength = displayGalleryImages.length
  const goToPrev = () => {
    setLightboxIndex((i) => (i <= 0 ? galleryLength - 1 : i - 1))
  }
  const goToNext = () => {
    setLightboxIndex((i) => (i >= galleryLength - 1 ? 0 : i + 1))
  }

  const title = pickI18n(resource?.titleI18n, lang, resource?.title)
  const description = pickI18n(resource?.descriptionI18n, lang, resource?.description)

  return (
    <main className="resource-detail-page container">
      <Breadcrumb resourceTitle={title} />
      <BackLink to="/resources">
        {t(lang, 'pages.resourceDetail.backToResources')}
      </BackLink>

      <article
        className="resource-detail"
        aria-labelledby="resource-title"
        aria-describedby={description ? 'resource-description' : undefined}
      >
        <header
          className={`resource-hero ${heroImage ? 'resource-hero--with-image' : 'resource-hero--no-image'}`}
        >
          {heroImage && (
            <div className="resource-hero-bg">
              <img src={heroImage} alt="" aria-hidden />
              <div className="resource-hero-overlay" />
            </div>
          )}
          <div className="resource-hero-content">
            <div className="resource-hero-badges">
              <span className="resource-category-pill">
                {getCategoryLabel(resource.category || 'general', lang)}
              </span>
              {resource.isFree && <span className="resource-badge resource-badge--free">Free</span>}
              {resource.isChildSpecific && (
                <span className="resource-badge resource-badge--child">For Children</span>
              )}
            </div>
            <h1
              id="resource-title"
              tabIndex={-1}
              className="resource-hero-title"
            >
              {title}
            </h1>
          </div>
        </header>

        <div className="resource-content">
          {resource.url && (
            <div className="resource-cta-wrap">
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="resource-cta-button"
              >
                {t(lang, 'pages.resourceDetail.visitWebsite')}
                <svg
                  className="resource-external-link-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </a>
            </div>
          )}

          {description && (
            <section className="resource-section resource-about">
              <h2 className="resource-section-title">{t(lang, 'pages.resourceDetail.aboutThisResource')}</h2>
              <p id="resource-description" className="resource-description">{description}</p>
            </section>
          )}

          {showGallerySeparately && (
            <section className="resource-section resource-gallery-section">
              <h2 className="resource-section-title">{t(lang, 'pages.resourceDetail.photos')}</h2>
              <div className="resource-gallery">
                {displayGalleryImages.map((img, index) => (
                  <figure
                    key={index}
                    className="resource-gallery-figure"
                    role="button"
                    tabIndex={0}
                    onClick={() => openLightbox(index)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        openLightbox(index)
                      }
                    }}
                    aria-label={tFormat(lang, 'pages.resourceDetail.viewPhotoNumber', { n: index + 1 })}
                  >
                    <img
                      src={img.asset.url}
                      alt={img.alt || tFormat(lang, 'pages.resourceDetail.photoNumber', { n: index + 1 })}
                      loading="lazy"
                    />
                    {img.caption && <figcaption>{img.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            </section>
          )}

          {(resource.contactEmail || resource.contactPhone || resource.address) && (
            <section className="resource-section resource-contact-section">
              <h2 className="resource-section-title">{t(lang, 'pages.resourceDetail.contact')}</h2>
              <div className="resource-contact-card">
                {resource.contactPhone && (
                  <a href={`tel:${resource.contactPhone}`} className="resource-contact-item">
                    <span className="resource-contact-icon">📞</span>
                    {resource.contactPhone}
                  </a>
                )}
                {resource.contactEmail && (
                  <a href={`mailto:${resource.contactEmail}`} className="resource-contact-item">
                    <span className="resource-contact-icon">✉️</span>
                    {resource.contactEmail}
                  </a>
                )}
                {resource.address?.street && (
                  <div className="resource-contact-item resource-contact-address">
                    <span className="resource-contact-icon">📍</span>
                    <span>
                      {resource.address.street}
                      <br />
                      {resource.address.city}, {resource.address.state} {resource.address.zipCode}
                    </span>
                  </div>
                )}
                {resource.address?.street && (
                  <Link
                    to={`/map?selectedResourceId=${encodeURIComponent(resourceId)}`}
                    className="resource-map-link"
                  >
                    {t(lang, 'pages.resourceDetail.viewOnMap')}
                    <svg
                      className="resource-external-link-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                  </Link>
                )}
              </div>
            </section>
          )}
        </div>

        {lightboxIndex != null && displayGalleryImages.length > 0 && (
          <div
            className="resource-lightbox"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={t(lang, 'pages.resourceDetail.lightboxLabel')}
          >
            <button
              type="button"
              className="resource-lightbox-close"
              onClick={closeLightbox}
              aria-label={t(lang, 'pages.resourceDetail.lightboxClose')}
            >
              ×
            </button>
            <button
              type="button"
              className="resource-lightbox-prev"
              onClick={(e) => {
                e.stopPropagation()
                goToPrev()
              }}
              aria-label={t(lang, 'pages.resourceDetail.lightboxPrev')}
            >
              ‹
            </button>
            <img
              src={displayGalleryImages[lightboxIndex]?.asset?.url}
              alt={displayGalleryImages[lightboxIndex]?.alt || tFormat(lang, 'pages.resourceDetail.photoNumber', { n: lightboxIndex + 1 })}
              onClick={(e) => e.stopPropagation()}
            />
            <button
              type="button"
              className="resource-lightbox-next"
              onClick={(e) => {
                e.stopPropagation()
                goToNext()
              }}
              aria-label={t(lang, 'pages.resourceDetail.lightboxNext')}
            >
              ›
            </button>
          </div>
        )}

        <WasThisHelpful
          resourceId={resourceId}
          initialHelpfulCount={resource.helpfulCount ?? 0}
          initialNotHelpfulCount={resource.notHelpfulCount ?? 0}
        />
        <ResourceComments resourceId={resourceId} />
      </article>
      <section className="cta-band-group resource-page-cta-group" aria-label={t(lang, 'pages.resourceDetail.ctaAriaLabel')}>
        <section className="cta-band">
          <p className="cta-band-text">{t(lang, 'pages.resourceDetail.addResourceDescription')}</p>
          <Link to="/submit" className="cta-band-button">
            {t(lang, 'pages.resourceDetail.addResourceButton')}
          </Link>
        </section>
        <section className="cta-band">
          <p className="cta-band-text">{t(lang, 'pages.resourceDetail.viewMapDescription')}</p>
          <Link to="/map" className="cta-band-button">
            {t(lang, 'pages.resourceDetail.viewMapButton')}
          </Link>
        </section>
      </section>
    </main>
  )
}

export default ResourceDetail
