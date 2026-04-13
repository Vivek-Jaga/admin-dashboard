import { classNames } from '../utils/classNames'

function HeroSection({ themeClasses }) {
  const heroMetrics = [
    { label: 'Completion', value: '80%' },
    { label: 'Last sync', value: '2 min ago' },
    { label: 'Team health', value: 'Stable' },
  ]

  return (
    <section className={classNames('overflow-hidden rounded-[2rem] border p-6 sm:p-8', themeClasses.panel)}>
      <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
        <div className="max-w-2xl">
          <div
            className={classNames(
              'inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em]',
              themeClasses.badge,
            )}
          >
            Task FE-2026-001
          </div>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
            Clean admin operations with a dashboard built for fast decisions.
          </h1>
          <p className={classNames('mt-4 max-w-xl text-base leading-7 sm:text-lg', themeClasses.textMuted)}>
            Monitor user growth, scan account activity, and manage operations from a responsive React dashboard that
            works across desktop, tablet, and mobile.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 xl:min-w-[420px]">
          {heroMetrics.map((metric) => (
            <article
              key={metric.label}
              className={classNames(
                'rounded-[1.5rem] border px-4 py-4 text-center sm:text-left',
                themeClasses.panelSubtle,
              )}
            >
              <p className={classNames('text-sm font-medium leading-6', themeClasses.textMuted)}>{metric.label}</p>
              <p className="mt-3 text-2xl font-semibold tracking-tight leading-tight">{metric.value}</p>
            </article>
          ))}
        </div>
      </div>

      <div className={classNames('mt-8 h-2 rounded-full', themeClasses.panelSubtle)}>
        <div className={classNames('h-full w-4/5 rounded-full bg-gradient-to-r', themeClasses.accent)} />
      </div>
    </section>
  )
}

export default HeroSection
