import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

const DEFAULT_COLLAPSE_CLASS = 'collapse-sample collapse-outline'

const FAQ_LOCAL_STYLES = `
  .faq-section {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  .faq-section .faq-card {
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  .faq-section .faq-card-header {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .faq-section .faq-card-header .component-meta {
    margin: 0;
  }

  .faq-section .faq-collapse-group {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
`

function CollapseItem({ item, className }) {
  const { heading, meta, body, points, defaultOpen = false } = item
  const [open, setOpen] = useState(defaultOpen)
  const scopeClass = className && className.trim().length > 0 ? className : DEFAULT_COLLAPSE_CLASS
  const list = Array.isArray(points) ? points : []

  return (
    <div className={`${scopeClass} ${open ? 'is-open' : ''}`}>
      <button
        type="button"
        className="collapse-trigger"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
      >
        <span className="collapse-caret" aria-hidden="true">
          {open ? '\u25BC' : '\u25B6'}
        </span>
        <span className="collapse-heading">{heading}</span>
        {meta ? <span className="collapse-meta">{meta}</span> : null}
      </button>
      <div className="collapse-content" aria-hidden={!open}>
        <div className="collapse-body">
          <p>{body}</p>
          {list.length > 0 && (
            <ul className="collapse-list">
              {list.map((point, index) => (
                <li key={`${heading ?? 'item'}-${index}`}>{point}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Faq() {
  const { t, i18n } = useTranslation()
  const sections = useMemo(() => {
    const raw = t('faq.sections', { returnObjects: true })
    return Array.isArray(raw) ? raw : []
  }, [t, i18n.language])
  const heading = t('faq.heading')
  const description = t('faq.description')

  return (
    <>
      <style>{FAQ_LOCAL_STYLES}</style>
      <section className="component-section faq-section">
        <header className="component-header">
          <h2 className="component-heading">{heading}</h2>
          <p className="component-description">{description}</p>
        </header>

        {sections.map((section, sectionIndex) => {
          const variant =
            section?.variantClass && section.variantClass.trim().length > 0
              ? section.variantClass
              : DEFAULT_COLLAPSE_CLASS
          const items = Array.isArray(section?.items) ? section.items : []

          return (
            <article
              key={section.title ?? `faq-section-${sectionIndex}`}
              className="alert-card faq-card"
            >
              <header className="faq-card-header">
                <span className="component-label">{section.title}</span>
                {section.description ? (
                  <p className="component-meta">{section.description}</p>
                ) : null}
              </header>
              <div className="faq-collapse-group">
                {items.map((item, itemIndex) => (
                  <CollapseItem
                    key={item.heading ?? `faq-item-${sectionIndex}-${itemIndex}`}
                    item={item}
                    className={variant}
                  />
                ))}
              </div>
            </article>
          )
        })}
      </section>
    </>
  )
}
