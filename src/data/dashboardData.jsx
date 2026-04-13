const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', shortLabel: 'DB' },
  { id: 'users', label: 'Users', shortLabel: 'US' },
  { id: 'reports', label: 'Reports', shortLabel: 'RP' },
  { id: 'settings', label: 'Settings', shortLabel: 'ST' },
]

const statCards = [
  {
    label: 'Total Users',
    value: '24,892',
    change: '+8.2%',
    positive: true,
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M16 19a4 4 0 0 0-8 0" />
        <circle cx="12" cy="11" r="3.5" />
        <path d="M18.5 8.5a2.5 2.5 0 1 1 0 5" />
        <path d="M5.5 8.5a2.5 2.5 0 1 0 0 5" />
      </svg>
    ),
  },
  {
    label: 'Active Sessions',
    value: '1,284',
    change: '+3.1%',
    positive: true,
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="M8 15h3l2-4 3 4h2" />
      </svg>
    ),
  },
  {
    label: 'Revenue',
    value: '$84,320',
    change: '+12.4%',
    positive: true,
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3v18" />
        <path d="M16.5 7.5a4.5 4.5 0 0 0-9 0c0 6 9 3 9 9a4.5 4.5 0 0 1-9 0" />
      </svg>
    ),
  },
  {
    label: 'Pending Orders',
    value: '312',
    change: '-1.7%',
    positive: false,
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M7 8h10" />
        <path d="M7 12h7" />
        <path d="M7 16h5" />
        <rect x="4" y="4" width="16" height="16" rx="3" />
      </svg>
    ),
  },
]

const users = [
  { name: 'Aarav Mehta', email: 'aarav.m@example.com', role: 'Admin', status: 'Active', joinDate: '2024-01-14' },
  { name: 'Diya Kapoor', email: 'diya.k@example.com', role: 'Manager', status: 'Active', joinDate: '2023-11-02' },
  { name: 'Rohan Singh', email: 'rohan.s@example.com', role: 'Support', status: 'Inactive', joinDate: '2024-06-23' },
  { name: 'Anika Sharma', email: 'anika.s@example.com', role: 'Editor', status: 'Active', joinDate: '2024-02-17' },
  { name: 'Kabir Jain', email: 'kabir.j@example.com', role: 'Analyst', status: 'Pending', joinDate: '2025-01-09' },
  { name: 'Mira Nair', email: 'mira.n@example.com', role: 'Manager', status: 'Active', joinDate: '2023-09-28' },
  { name: 'Ishaan Patel', email: 'ishaan.p@example.com', role: 'Support', status: 'Pending', joinDate: '2024-08-19' },
  { name: 'Sara Thomas', email: 'sara.t@example.com', role: 'Editor', status: 'Active', joinDate: '2025-02-11' },
  { name: 'Vivaan Gupta', email: 'vivaan.g@example.com', role: 'Admin', status: 'Active', joinDate: '2023-12-04' },
  { name: 'Priya Desai', email: 'priya.d@example.com', role: 'Analyst', status: 'Inactive', joinDate: '2024-04-22' },
  { name: 'Neel Verma', email: 'neel.v@example.com', role: 'Support', status: 'Active', joinDate: '2025-03-05' },
  { name: 'Tara Roy', email: 'tara.r@example.com', role: 'Editor', status: 'Pending', joinDate: '2024-10-30' },
]

const appThemes = {
  light: {
    shell: 'bg-slate-50 text-slate-900',
    accent: 'from-sky-500 via-cyan-500 to-emerald-400',
    sidebar:
      'border-slate-200/80 bg-white/85 text-slate-700 shadow-[0_25px_60px_-20px_rgba(15,23,42,0.18)] backdrop-blur-xl',
    sidebarMuted: 'text-slate-500',
    sidebarHover: 'hover:bg-slate-100 hover:text-slate-900',
    sidebarActive: 'bg-slate-900 text-white shadow-lg shadow-slate-900/20',
    panel: 'border-slate-200/70 bg-white/80 text-slate-900 shadow-[0_25px_60px_-20px_rgba(15,23,42,0.16)] backdrop-blur-xl',
    panelSubtle: 'border-slate-200/80 bg-white/65',
    textMuted: 'text-slate-500',
    border: 'border-slate-200/80',
    input:
      'border-slate-200 bg-white/80 text-slate-900 placeholder:text-slate-400 focus:border-sky-400 focus:ring-sky-100',
    pageBackground:
      'bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.16),_transparent_28%),linear-gradient(180deg,_#f8fbff_0%,_#eef4ff_100%)]',
    badge: 'bg-slate-100 text-slate-700',
    positive: 'bg-emerald-50 text-emerald-600',
    negative: 'bg-rose-50 text-rose-600',
    tableHeader: 'bg-slate-100/80 text-slate-500',
    rowHover: 'hover:bg-slate-50/80',
  },
  dark: {
    shell: 'bg-slate-950 text-slate-100',
    accent: 'from-cyan-400 via-blue-500 to-indigo-500',
    sidebar:
      'border-slate-800 bg-slate-900/90 text-slate-300 shadow-[0_25px_60px_-20px_rgba(15,23,42,0.65)] backdrop-blur-xl',
    sidebarMuted: 'text-slate-500',
    sidebarHover: 'hover:bg-slate-800 hover:text-white',
    sidebarActive: 'bg-white text-slate-900 shadow-lg shadow-cyan-500/10',
    panel: 'border-slate-800 bg-slate-900/75 text-slate-100 shadow-[0_25px_60px_-20px_rgba(15,23,42,0.65)] backdrop-blur-xl',
    panelSubtle: 'border-slate-800 bg-slate-900/70',
    textMuted: 'text-slate-400',
    border: 'border-slate-800',
    input:
      'border-slate-700 bg-slate-950/70 text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:ring-cyan-950',
    pageBackground:
      'bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.14),_transparent_26%),linear-gradient(180deg,_#020617_0%,_#111827_100%)]',
    badge: 'bg-slate-800 text-slate-300',
    positive: 'bg-emerald-500/10 text-emerald-300',
    negative: 'bg-rose-500/10 text-rose-300',
    tableHeader: 'bg-slate-800/70 text-slate-400',
    rowHover: 'hover:bg-slate-800/60',
  },
}

export { appThemes, navigationItems, statCards, users }
