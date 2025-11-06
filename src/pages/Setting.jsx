import { useEffect, useMemo, useState } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import useDatabaseStore from '../state/useDatabaseStore'

const LANGUAGE_STATES = [
  { value: 'id', labelKey: 'settings.languageOptions.id' },
  { value: 'en', labelKey: 'settings.languageOptions.en' },
]

export default function Setting() {
  const { t, i18n } = useTranslation()
  const initialize = useDatabaseStore((state) => state.initialize)
  const ready = useDatabaseStore((state) => state.ready)
  const currentUser = useDatabaseStore((state) => state.currentUser)
  const dataVersion = useDatabaseStore((state) => state.dataVersion)
  const getUserPreferences = useDatabaseStore((state) => state.getUserPreferences)
  const setUserPreferences = useDatabaseStore((state) => state.setUserPreferences)

  const [language, setLanguage] = useState(() => i18n.language || 'id')
  const [feedback, setFeedback] = useState('')

  useEffect(() => {
    initialize()
  }, [initialize])

  const preferences = useMemo(() => {
    if (!ready || !currentUser) return null
    return getUserPreferences(currentUser.id)
  }, [ready, currentUser, getUserPreferences, dataVersion])

  useEffect(() => {
    if (preferences?.language && preferences.language !== language) {
      setLanguage(preferences.language)
    }
  }, [preferences, language])

  useEffect(() => {
    i18n.changeLanguage(language)
  }, [language, i18n])

  useEffect(() => {
    if (!feedback) return undefined
    const timer = setTimeout(() => setFeedback(''), 2400)
    return () => clearTimeout(timer)
  }, [feedback])

  const languageNames = useMemo(
    () => ({
      id: t('settings.languageNames.id'),
      en: t('settings.languageNames.en'),
    }),
    [t],
  )

  const languageOptions = useMemo(
    () =>
      LANGUAGE_STATES.map((state) => ({
        value: state.value,
        label: t(state.labelKey),
      })),
    [t],
  )

  const activeLanguageName = languageNames[language] ?? language

  const handleLanguageSwap = () => {
    const next = language === 'id' ? 'en' : 'id'
    setLanguage(next)
    if (currentUser) {
      setUserPreferences(currentUser.id, { language: next })
    }
    setFeedback(t('settings.feedback', { language: languageNames[next] ?? next }))
  }

  if (!ready) {
    return (
      <section className="settings-section">
        <p className="settings-placeholder">{t('settings.placeholder')}</p>
      </section>
    )
  }

  return (
    <section className="settings-section">
      <header className="settings-header">
        <h2>{t('settings.title')}</h2>
        <p>{t('settings.description')}</p>
      </header>

      <article className="settings-card">
        <header>
          <div>
            <h3>{t('settings.language.title')}</h3>
            <p>{t('settings.language.description')}</p>
          </div>
          <span className="settings-language-label">{activeLanguageName}</span>
        </header>

        <div className="settings-language-swap swap-preview swap-slide">
          <button
            type="button"
            className="swap-button"
            onClick={handleLanguageSwap}
            aria-label={t('settings.language.swapAria')}
          >
            {languageOptions.map((option) => (
              <span key={option.value} className="swap-state" data-active={option.value === language}>
                {option.label}
              </span>
            ))}
          </button>
        </div>

        <div className="settings-language-footnote">
          <p>{t('settings.language.note')}</p>
          {feedback && <span className="settings-feedback">{feedback}</span>}
        </div>
      </article>

      {!currentUser && (
        <article className="settings-card settings-hint-card">
          <header>
            <div>
              <h3>{t('settings.guestInfo.title')}</h3>
              <p>{t('settings.guestInfo.body')}</p>
            </div>
          </header>
          <div className="settings-language-footnote">
            <Trans i18nKey="settings.guestInfo.note" components={{ strong: <strong /> }} />
          </div>
        </article>
      )}
    </section>
  )
}
