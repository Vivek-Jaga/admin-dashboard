import { useEffect, useMemo, useState } from 'react'
import { appThemes, users } from '../data/dashboardData'
import { compareValues } from '../utils/table'

function useDashboardState() {
  const [activeItem, setActiveItem] = useState('dashboard')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [theme, setTheme] = useState(() => localStorage.getItem('dashboard-theme') || 'light')
  const [sortConfig, setSortConfig] = useState({ key: 'joinDate', direction: 'desc' })

  useEffect(() => {
    localStorage.setItem('dashboard-theme', theme)
    document.documentElement.dataset.theme = theme
  }, [theme])

  const themeClasses = appThemes[theme]

  const filteredRows = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase()

    const matchingUsers = normalizedSearch
      ? users.filter(
          (user) =>
            user.name.toLowerCase().includes(normalizedSearch) ||
            user.email.toLowerCase().includes(normalizedSearch),
        )
      : users

    return [...matchingUsers].sort((left, right) =>
      compareValues(left[sortConfig.key], right[sortConfig.key], sortConfig.direction),
    )
  }, [searchTerm, sortConfig])

  const handleSort = (key) => {
    setSortConfig((currentSort) => ({
      key,
      direction: currentSort.key === key && currentSort.direction === 'asc' ? 'desc' : 'asc',
    }))
  }

  const handleNavigationSelect = (itemId) => {
    setActiveItem(itemId)
    setMobileOpen(false)
  }

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))
  }

  const toggleMobileMenu = () => {
    setMobileOpen((currentState) => !currentState)
  }

  const closeMobileMenu = () => {
    setMobileOpen(false)
  }

  return {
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
  }
}

export default useDashboardState
