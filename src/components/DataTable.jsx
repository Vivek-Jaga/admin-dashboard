import { ChevronIcon, SearchIcon } from './Icons'
import { classNames } from '../utils/classNames'
import { formatJoinDate } from '../utils/table'

const columns = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role' },
  { key: 'status', label: 'Status' },
  { key: 'joinDate', label: 'Join Date' },
]

function DataTable({ rows, searchTerm, onSearchChange, sortConfig, onSort, themeClasses }) {
  return (
    <section className={classNames('rounded-[2rem] border p-5 sm:p-6', themeClasses.panel)}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className={classNames('text-sm font-medium uppercase tracking-[0.3em]', themeClasses.textMuted)}>
            Team Directory
          </p>
          <h3 className="mt-2 text-2xl font-semibold">User management table</h3>
        </div>

        <label className="relative block w-full max-w-md">
          <span
            className={classNames(
              'pointer-events-none absolute left-4 top-1/2 -translate-y-1/2',
              themeClasses.textMuted,
            )}
          >
            <SearchIcon />
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search by name or email"
            className={classNames(
              'w-full rounded-2xl border py-3 pl-12 pr-4 outline-none transition focus:ring-4',
              themeClasses.input,
            )}
          />
        </label>
      </div>

      <div className={classNames('mt-6 overflow-x-auto rounded-[1.5rem] border', themeClasses.border)}>
        <table className="min-w-full text-left text-sm">
          <thead className={themeClasses.tableHeader}>
            <tr>
              {columns.map((column) => {
                const active = sortConfig.key === column.key
                const direction = active ? sortConfig.direction : 'asc'

                return (
                  <th key={column.key} className="px-5 py-4 font-semibold">
                    <button
                      type="button"
                      onClick={() => onSort(column.key)}
                      className="inline-flex items-center gap-2"
                    >
                      {column.label}
                      <span className={classNames(active ? 'opacity-100' : 'opacity-40')}>
                        <ChevronIcon direction={direction === 'asc' ? 'up' : 'down'} />
                      </span>
                    </button>
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {rows.map((user) => (
              <tr
                key={user.email}
                className={classNames('border-t transition', themeClasses.border, themeClasses.rowHover)}
              >
                <td className="px-5 py-4 font-semibold">{user.name}</td>
                <td className={classNames('px-5 py-4', themeClasses.textMuted)}>{user.email}</td>
                <td className="px-5 py-4">{user.role}</td>
                <td className="px-5 py-4">
                  <span
                    className={classNames(
                      'inline-flex rounded-full px-3 py-1 text-xs font-semibold',
                      user.status === 'Active'
                        ? themeClasses.positive
                        : user.status === 'Pending'
                          ? themeClasses.badge
                          : themeClasses.negative,
                    )}
                  >
                    {user.status}
                  </span>
                </td>
                <td className={classNames('px-5 py-4', themeClasses.textMuted)}>
                  {formatJoinDate(user.joinDate)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        className={classNames(
          'mt-4 flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-between',
          themeClasses.textMuted,
        )}
      >
        <p>Showing {rows.length} users after filtering.</p>
        <p>Tap column headers to sort ascending or descending.</p>
      </div>
    </section>
  )
}

export default DataTable
