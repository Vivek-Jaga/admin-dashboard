import DataTable from './DataTable'
import Header from './Header'
import HeroSection from './HeroSection'
import Sidebar from './Sidebar'
import StatCard from './StatCard'
import { statCards } from '../data/dashboardData'
import useDashboardState from '../hooks/useDashboardState'
import { classNames } from '../utils/classNames'

const pageContent = {
  dashboard: {
    eyebrow: 'Admin Dashboard',
    title: 'Overview & live metrics',
  },
  users: {
    eyebrow: 'User Workspace',
    title: 'Manage your team directory',
  },
  reports: {
    eyebrow: 'Reporting Center',
    title: 'Performance snapshots & exports',
  },
  settings: {
    eyebrow: 'System Settings',
    title: 'Preferences & admin controls',
  },
}

function SummaryPanel({ title, description, stats, themeClasses }) {
  return (
    <section className={classNames('rounded-[2rem] border p-6 sm:p-8', themeClasses.panel)}>
      <p className={classNames('text-sm font-medium uppercase tracking-[0.3em]', themeClasses.textMuted)}>{title}</p>
      <p className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">{description}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <article key={stat.label} className={classNames('rounded-[1.5rem] border p-5', themeClasses.panelSubtle)}>
            <p className={classNames('text-sm', themeClasses.textMuted)}>{stat.label}</p>
            <p className="mt-3 text-3xl font-semibold">{stat.value}</p>
            <p className={classNames('mt-2 text-sm leading-6', themeClasses.textMuted)}>{stat.note}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function ChecklistPanel({ title, items, themeClasses }) {
  return (
    <section className={classNames('rounded-[2rem] border p-6 sm:p-8', themeClasses.panel)}>
      <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {items.map((item) => (
          <article key={item.label} className={classNames('rounded-[1.5rem] border p-5', themeClasses.panelSubtle)}>
            <p className={classNames('text-xs font-medium uppercase tracking-[0.3em]', themeClasses.textMuted)}>
              {item.status}
            </p>
            <p className="mt-3 text-xl font-semibold">{item.label}</p>
            <p className={classNames('mt-2 text-sm leading-6', themeClasses.textMuted)}>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function SectionTransition({ sectionKey, children }) {
  return (
    <div key={sectionKey} className="animate-section-enter space-y-4">
      {children}
    </div>
  )
}

function DashboardPage() {
  const {
    activeItem,
    filteredRows,
    mobileOpen,
    searchTerm,
    sortConfig,
    theme,
    themeClasses,
    closeMobileMenu,
    handleNavigationSelect,
    handleSort,
    setSearchTerm,
    toggleMobileMenu,
    toggleTheme,
  } = useDashboardState()

  const activePage = pageContent[activeItem]

  const renderActiveSection = () => {
    if (activeItem === 'dashboard') {
      return (
        <>
          <HeroSection themeClasses={themeClasses} />

          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {statCards.map((stat) => (
              <StatCard key={stat.label} stat={stat} themeClasses={themeClasses} />
            ))}
          </section>

          <DataTable
            rows={filteredRows}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            sortConfig={sortConfig}
            onSort={handleSort}
            themeClasses={themeClasses}
          />
        </>
      )
    }

    if (activeItem === 'users') {
      return (
        <>
          <SummaryPanel
            title="Users overview"
            description="Browse your team list, review account state, and quickly filter people by name or email."
            stats={[
              { label: 'Total members', value: '24,892', note: 'Across all access levels and departments.' },
              { label: 'Pending invites', value: '128', note: 'Accounts awaiting activation this week.' },
              { label: 'Admins', value: '42', note: 'Users with elevated control permissions.' },
            ]}
            themeClasses={themeClasses}
          />
          <DataTable
            rows={filteredRows}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            sortConfig={sortConfig}
            onSort={handleSort}
            themeClasses={themeClasses}
          />
        </>
      )
    }

    if (activeItem === 'reports') {
      return (
        <ChecklistPanel
          title="Reports workspace"
          items={[
            {
              status: 'Ready',
              label: 'Weekly performance report',
              description: 'Includes growth trends, order status, and revenue summary for the current sprint.',
            },
            {
              status: 'Scheduled',
              label: 'User activity export',
              description: 'Prepared for Monday morning review with filtered account engagement data.',
            },
            {
              status: 'Draft',
              label: 'Revenue variance snapshot',
              description: 'Highlights month-over-month changes and flags unusual dips in order value.',
            },
            {
              status: 'Pending',
              label: 'Operations summary deck',
              description: 'Waiting for final KPI validation before the stakeholder sync.',
            },
          ]}
          themeClasses={themeClasses}
        />
      )
    }

    return (
      <ChecklistPanel
        title="Settings workspace"
        items={[
          {
            status: 'Enabled',
            label: 'Theme preference',
            description: 'Light and dark mode toggle is active and saved locally on refresh.',
          },
          {
            status: 'Review',
            label: 'Notification rules',
            description: 'Audit delivery preferences for admin alerts, user invites, and reporting reminders.',
          },
          {
            status: 'Secure',
            label: 'Access controls',
            description: 'Role-based navigation and admin-only actions can be configured here later.',
          },
          {
            status: 'Planned',
            label: 'Profile customization',
            description: 'Reserved space for updating account details, initials, and avatar behavior.',
          },
        ]}
        themeClasses={themeClasses}
      />
    )
  }

  return (
    <div
      className={classNames(
        'min-h-screen transition-colors duration-300',
        themeClasses.shell,
        themeClasses.pageBackground,
      )}
    >
      <div className="mx-auto flex min-h-screen max-w-7xl gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Sidebar
          activeItem={activeItem}
          mobileOpen={mobileOpen}
          onClose={closeMobileMenu}
          onSelect={handleNavigationSelect}
          themeClasses={themeClasses}
        />

        <main className="flex-1 space-y-4 py-1 md:py-4">
          <Header
            mobileOpen={mobileOpen}
            onMenuToggle={toggleMobileMenu}
            theme={theme}
            onThemeToggle={toggleTheme}
            themeClasses={themeClasses}
            eyebrow={activePage.eyebrow}
            title={activePage.title}
          />

          <SectionTransition sectionKey={activeItem}>{renderActiveSection()}</SectionTransition>
        </main>
      </div>
    </div>
  )
}

export default DashboardPage
