import { classNames } from '../utils/classNames'

function StatCard({ stat, themeClasses }) {
  return (
    <article className={classNames('rounded-[1.75rem] border p-5', themeClasses.panel)}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className={classNames('text-sm font-medium', themeClasses.textMuted)}>{stat.label}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight">{stat.value}</p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-400 text-white shadow-lg shadow-sky-500/20">
          {stat.icon}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <span
          className={classNames(
            'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold',
            stat.positive ? themeClasses.positive : themeClasses.negative,
          )}
        >
          {stat.change}
        </span>
        <span className={classNames('text-sm', themeClasses.textMuted)}>vs last month</span>
      </div>
    </article>
  )
}

export default StatCard
