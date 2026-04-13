import { navigationItems } from '../data/dashboardData'
import { classNames } from '../utils/classNames'

function Sidebar({ activeItem, mobileOpen, onClose, onSelect, themeClasses }) {
  return (
    <>
      <div
        className={classNames(
          'fixed inset-0 z-30 bg-slate-950/45 transition md:hidden',
          mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={onClose}
      />

      <aside
        className={classNames(
          'fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r px-5 py-6 transition duration-300 md:sticky md:translate-x-0 md:self-start md:rounded-[2rem]',
          themeClasses.sidebar,
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className={classNames('text-sm font-medium tracking-[0.3em] uppercase', themeClasses.sidebarMuted)}>
              Admin
            </p>
            <h1 className="mt-2 text-2xl font-semibold">Control Hub</h1>
          </div>

          <button
            type="button"
            onClick={onClose}
            className={classNames(
              'inline-flex h-10 w-10 items-center justify-center rounded-2xl border md:hidden',
              themeClasses.panelSubtle,
            )}
            aria-label="Close sidebar"
          >
            <span className="text-lg leading-none">x</span>
          </button>
        </div>

        <nav className="mt-10 space-y-2">
          {navigationItems.map((item) => {
            const active = activeItem === item.id

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(item.id)}
                className={classNames(
                  'flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium transition',
                  active ? themeClasses.sidebarActive : classNames(themeClasses.sidebarHover, themeClasses.sidebarMuted),
                )}
              >
                <span
                  className={classNames(
                    'inline-flex h-10 w-10 items-center justify-center rounded-2xl text-xs font-semibold tracking-[0.2em]',
                    active ? 'bg-white/15 text-current' : themeClasses.panelSubtle,
                  )}
                >
                  {item.shortLabel}
                </span>
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div className={classNames('mt-auto rounded-[1.75rem] border p-4', themeClasses.panelSubtle)}>
          <p className={classNames('text-xs font-medium uppercase tracking-[0.3em]', themeClasses.sidebarMuted)}>
            Sprint Status
          </p>
          <p className="mt-3 text-lg font-semibold">UI delivery in progress</p>
          <p className={classNames('mt-2 text-sm leading-6', themeClasses.textMuted)}>
            Responsive layout, dark mode, and interactive table features are ready for review.
          </p>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
