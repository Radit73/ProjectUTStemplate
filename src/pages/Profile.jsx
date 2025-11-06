import { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import useDatabaseStore from '../state/useDatabaseStore'

const MONTH_FALLBACK = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const PROFILE_LOCAL_STYLES = `
  .profile-page {
    display: flex;
    flex-direction: column;
    gap: 22px;
  }

  .profile-page .profile-placeholder-card {
    text-align: center;
    color: #475569;
  }

  .profile-page .profile-placeholder {
    margin: 0;
    color: #64748b;
  }

  .profile-page .profile-placeholder-note {
    margin-top: 16px;
    padding: 14px 16px;
    border-radius: 14px;
    border: 1px dashed rgba(148, 163, 184, 0.4);
    background: rgba(241, 245, 249, 0.65);
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .profile-page .profile-placeholder-note strong {
    font-size: 0.98rem;
    color: #0f172a;
  }

  .profile-page .profile-placeholder-card strong {
    display: block;
    font-size: 1rem;
    color: #0f172a;
  }

  .profile-page .profile-hero-card {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 28px;
  }

  .profile-page .profile-hero-card h2 {
    margin: 0 0 10px;
    font-size: 1.4rem;
    color: #0f172a;
  }

  .profile-page .profile-meta-group {
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-width: 220px;
  }

  .profile-page .profile-meta-badge {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 14px;
    border-radius: 16px;
    border: 1px solid rgba(148, 163, 184, 0.28);
    background: rgba(248, 250, 252, 0.85);
  }

  .profile-page .profile-meta-label {
    font-size: 0.78rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #64748b;
  }

  .profile-page .profile-meta-value {
    font-size: 0.95rem;
    font-weight: 600;
    color: #0f172a;
  }

  .profile-page .profile-summary-grid {
    width: 100%;
  }

  .profile-page .profile-stat-card {
    display: flex;
    flex-direction: column;
    gap: 10px;
    height: 100%;
  }

  .profile-page .profile-stat-card .component-label {
    align-self: flex-start;
    font-size: 0.8rem;
    color: #64748b;
  }

  .profile-page .profile-stat-value {
    font-size: 2rem;
    font-weight: 700;
    color: #0f172a;
  }

  .profile-page .profile-stat-desc {
    margin: 0;
    font-size: 0.88rem;
    color: #475569;
  }

  .profile-page .profile-chart-card,
  .profile-page .profile-status-card {
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  .profile-page .profile-chart-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
  }

  .profile-page .profile-chart-header h3 {
    margin: 0 0 6px;
    font-size: 1.1rem;
    color: #0f172a;
  }

  .profile-page .profile-chart-header p {
    margin: 0;
    color: #64748b;
    font-size: 0.9rem;
  }

  .profile-page .profile-chart-total {
    display: inline-flex;
    align-items: center;
    padding: 6px 12px;
    border-radius: 999px;
    background: rgba(59, 130, 246, 0.12);
    color: #1d4ed8;
    font-size: 0.82rem;
    font-weight: 600;
  }

  .profile-page .profile-chart {
    display: flex;
    align-items: flex-end;
    gap: 14px;
    height: 220px;
  }

  .profile-page .profile-chart-bar {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }

  .profile-page .profile-chart-value {
    font-size: 0.82rem;
    color: #475569;
  }

  .profile-page .profile-chart-fill-wrapper {
    width: 100%;
    max-width: 42px;
    height: 160px;
    display: flex;
    align-items: flex-end;
    justify-content: center;
  }

  .profile-page .profile-chart-fill {
    display: block;
    width: 100%;
    background: linear-gradient(135deg, rgba(37, 99, 235, 0.18), rgba(59, 130, 246, 0.32));
    border-radius: 12px 12px 4px 4px;
    transition: height 0.3s ease;
  }

  .profile-page .profile-chart-label {
    font-size: 0.78rem;
    color: #94a3b8;
  }

  .profile-page .profile-status-card header h3 {
    margin: 0 0 6px;
    font-size: 1.08rem;
    color: #0f172a;
  }

  .profile-page .profile-status-card header p {
    margin: 0;
    color: #64748b;
    font-size: 0.9rem;
  }

  .profile-page .profile-status-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 16px;
  }

  .profile-page .profile-status-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 14px 16px;
    border-radius: 14px;
    border: 1px solid rgba(148, 163, 184, 0.24);
    background: rgba(248, 250, 252, 0.85);
    color: #0f172a;
  }

  .profile-page .profile-status-label {
    font-size: 0.9rem;
    font-weight: 500;
  }

  .profile-page .profile-status-count {
    font-size: 1rem;
    font-weight: 600;
    color: #2563eb;
  }

  @media (max-width: 840px) {
    .profile-page .profile-hero-card {
      flex-direction: column;
    }

    .profile-page .profile-meta-group {
      width: 100%;
      flex-direction: row;
      justify-content: space-between;
    }

    .profile-page .profile-meta-badge {
      flex: 1;
    }
  }

  @media (max-width: 640px) {
    .profile-page .profile-chart-header {
      flex-direction: column;
      align-items: flex-start;
    }

    .profile-page .profile-meta-group {
      flex-direction: column;
    }
  }
`

export default function Profile() {
  const { t, i18n } = useTranslation()
  const initialize = useDatabaseStore((state) => state.initialize)
  const ready = useDatabaseStore((state) => state.ready)
  const currentUser = useDatabaseStore((state) => state.currentUser)
  const getMonthlyPostingStats = useDatabaseStore((state) => state.getMonthlyPostingStats)
  const getTodoDueSummary = useDatabaseStore((state) => state.getTodoDueSummary)
  const getCompletionStats = useDatabaseStore((state) => state.getCompletionStats)

  useEffect(() => {
    initialize()
  }, [initialize])

  const monthLabels = useMemo(() => {
    const raw = t('profile.months', { returnObjects: true })
    return Array.isArray(raw) && raw.length === 12 ? raw : MONTH_FALLBACK
  }, [t, i18n.language])

  const statusLabels = useMemo(() => {
    const raw = t('profile.status.labels', { returnObjects: true })
    return raw && typeof raw === 'object' ? raw : {}
  }, [t, i18n.language])

  const activeYear = useMemo(() => new Date().getFullYear(), [])

  const monthlyStats = useMemo(() => {
    if (!ready || !currentUser) return []
    const raw = getMonthlyPostingStats({ year: activeYear, userId: currentUser.id })
    const byMonth = raw.reduce((acc, item) => {
      acc[item.month] = item.total
      return acc
    }, {})
    return monthLabels.map((label, index) => ({
      label,
      value: Number(byMonth[index + 1] ?? 0),
      month: index + 1,
    }))
  }, [ready, currentUser, getMonthlyPostingStats, activeYear, monthLabels])

  const dueSummary = useMemo(() => {
    if (!ready || !currentUser) return { withDue: 0, withoutDue: 0 }
    return getTodoDueSummary(currentUser.id)
  }, [ready, currentUser, getTodoDueSummary])

  const completionBreakdown = useMemo(() => {
    if (!ready || !currentUser) return []
    return getCompletionStats(currentUser.id).map((item) => ({
      ...item,
      label: statusLabels[item.status] ?? item.status,
    }))
  }, [ready, currentUser, getCompletionStats, statusLabels])

  if (!ready) {
    const loadingText = t('profile.loading')

    return (
      <>
        <style>{PROFILE_LOCAL_STYLES}</style>
        <section className="component-section profile-page">
          <article className="alert-card profile-placeholder-card">
            <p className="profile-placeholder">{loadingText}</p>
          </article>
        </section>
      </>
    )
  }

  if (!currentUser) {
    const headingText = t('profile.notLoggedIn.heading')
    const descriptionText = t('profile.notLoggedIn.description')
    const statusText = t('profile.notLoggedIn.status')
    const messageBefore = t('profile.notLoggedIn.messageBefore')
    const messageAfter = t('profile.notLoggedIn.messageAfter')
    const linkLabel = t('profile.notLoggedIn.linkLabel')

    return (
      <>
        <style>{PROFILE_LOCAL_STYLES}</style>
        <section className="component-section profile-page">
          <article className="alert-card profile-placeholder-card">
            <h2 className="component-heading">{headingText}</h2>
            <p className="component-description">{descriptionText}</p>
            <div className="profile-placeholder-note" role="alert">
              <strong>{statusText}</strong>
              <p>
                {messageBefore}{' '}
                <span className="profile-meta-value">{linkLabel}</span>{' '}
                {messageAfter}
              </p>
            </div>
          </article>
        </section>
      </>
    )
  }

  const totalPosts = monthlyStats.reduce((sum, entry) => sum + entry.value, 0)
  const maxMonthlyValue = monthlyStats.reduce((max, entry) => Math.max(max, entry.value), 0)
  const roleMap = t('profile.meta.roles', { returnObjects: true }) || {}
  const roleValue = roleMap[currentUser.role] ?? currentUser.role

  const heroLabel = t('profile.hero.label')
  const heroTitle = t('profile.hero.title', { name: currentUser.name })
  const heroDescription = t('profile.hero.description', { year: activeYear })
  const roleLabel = t('profile.meta.role')
  const emailLabel = t('profile.meta.email')

  const summaryCards = [
    {
      key: 'total',
      title: t('profile.cards.total.title'),
      value: totalPosts,
      description: t('profile.cards.total.description', { year: activeYear }),
    },
    {
      key: 'withDue',
      title: t('profile.cards.withDue.title'),
      value: dueSummary.withDue,
      description: t('profile.cards.withDue.description'),
    },
    {
      key: 'withoutDue',
      title: t('profile.cards.withoutDue.title'),
      value: dueSummary.withoutDue,
      description: t('profile.cards.withoutDue.description'),
    },
  ]

  const chartTitle = t('profile.chart.title')
  const chartSubtitle = t('profile.chart.subtitle', { year: activeYear })
  const chartTotalText = t('profile.chart.total', { count: totalPosts, year: activeYear })
  const chartAria = t('profile.chart.aria', { year: activeYear })

  const statusTitle = t('profile.status.title')
  const statusDescription = t('profile.status.description')
  const statusEmpty = t('profile.status.empty')

  return (
    <>
      <style>{PROFILE_LOCAL_STYLES}</style>
      <section className="component-section profile-page">
        <article className="alert-card profile-hero-card">
          <div>
            <span className="component-label">{heroLabel}</span>
            <h2>{heroTitle}</h2>
            <p className="component-description">{heroDescription}</p>
          </div>
          <div className="profile-meta-group">
            <div className="profile-meta-badge">
              <span className="profile-meta-label">{roleLabel}</span>
              <span className="profile-meta-value">{roleValue}</span>
            </div>
            <div className="profile-meta-badge">
              <span className="profile-meta-label">{emailLabel}</span>
              <span className="profile-meta-value">{currentUser.email}</span>
            </div>
          </div>
        </article>

        <div className="alert-card-grid profile-summary-grid">
          {summaryCards.map((card) => (
            <StatCard
              key={card.key}
              title={card.title}
              highlight={card.value}
              description={card.description}
            />
          ))}
        </div>

        <section className="alert-card profile-chart-card">
          <header className="profile-chart-header">
            <div>
              <h3>{chartTitle}</h3>
              <p>{chartSubtitle}</p>
            </div>
            <span className="profile-chart-total">{chartTotalText}</span>
          </header>
          <div
            className="profile-chart"
            role="img"
            aria-label={chartAria}
          >
            {monthlyStats.map((entry) => {
              const height = maxMonthlyValue > 0 ? Math.round((entry.value / maxMonthlyValue) * 100) : 0
              const barHeight = entry.value > 0 ? Math.max(height, 6) : 0
              return (
                <div key={entry.month} className="profile-chart-bar">
                  <span className="profile-chart-value">{entry.value}</span>
                  <div className="profile-chart-fill-wrapper" aria-hidden="true">
                    <div className="profile-chart-fill" style={{ height: `${barHeight}%` }} />
                  </div>
                  <span className="profile-chart-label">{entry.label}</span>
                </div>
              )
            })}
          </div>
        </section>

        <section className="alert-card profile-status-card">
          <header>
            <h3>{statusTitle}</h3>
            <p>{statusDescription}</p>
          </header>
          <div className="profile-status-grid">
            {completionBreakdown.length === 0 ? (
              <p className="profile-placeholder">{statusEmpty}</p>
            ) : (
              completionBreakdown.map((status) => (
                <div key={status.status} className="profile-status-item">
                  <span className="profile-status-label">{status.label}</span>
                  <span className="profile-status-count">{status.total}</span>
                </div>
              ))
            )}
          </div>
        </section>
      </section>
    </>
  )
}

function StatCard({ title, highlight, description }) {
  return (
    <article className="alert-card profile-stat-card">
      <span className="component-label">{title}</span>
      <span className="profile-stat-value">{highlight}</span>
      <p className="profile-stat-desc">{description}</p>
    </article>
  )
}
