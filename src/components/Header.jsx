import { MenuIcon, MoonIcon, SunIcon } from './Icons'
import { classNames } from '../utils/classNames'

function Header({ mobileOpen, onMenuToggle, theme, onThemeToggle, themeClasses, eyebrow, title }) {
  return (
    <header
      className={classNames(
        'flex flex-col gap-4 rounded-[2rem] border p-5 lg:flex-row lg:items-center lg:justify-between',
        themeClasses.panel,
      )}
    >
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={onMenuToggle}
          className={classNames(
            'inline-flex h-11 w-11 items-center justify-center rounded-2xl border md:hidden',
            themeClasses.panelSubtle,
          )}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <MenuIcon />
        </button>

        <div>
          <p className={classNames('text-sm font-medium uppercase tracking-[0.3em]', themeClasses.textMuted)}>
            {eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">{title}</h2>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onThemeToggle}
          className={classNames(
            'inline-flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-medium',
            themeClasses.panelSubtle,
          )}
        >
          {theme === 'light' ? <MoonIcon /> : <SunIcon />}
          {theme === 'light' ? 'Dark mode' : 'Light mode'}
        </button>

        <div className={classNames('flex items-center gap-3 rounded-2xl border px-4 py-3', themeClasses.panelSubtle)}>
          <div className="text-right">
            <p className={classNames('text-xs uppercase tracking-[0.3em]', themeClasses.textMuted)}>Signed in</p>
            <p className="mt-1 text-sm font-semibold">Vivek Jaga</p>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-emerald-400 font-semibold text-white">
            VJ
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
