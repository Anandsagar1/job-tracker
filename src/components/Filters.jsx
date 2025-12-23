const controlStyles =
  'w-full rounded-xl border border-slate-700 bg-slate-900/60 px-3.5 py-3 text-sm text-slate-100 placeholder:text-slate-500 shadow-inner shadow-slate-950/30 transition focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/80'

export default function Filters({
  statusFilter,
  sortOrder,
  searchTerm,
  onStatusChange,
  onSortChange,
  onSearchChange,
  statusOptions,
}) {
  return (
    <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3 sm:min-w-[420px] sm:max-w-xl">
      <label className="sr-only" htmlFor="statusFilter">
        Filter by status
      </label>
      <select
        id="statusFilter"
        className={controlStyles}
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value)}
      >
        <option value="all">All statuses</option>
        {statusOptions.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>

      <label className="sr-only" htmlFor="sortOrder">
        Sort by date applied
      </label>
      <select
        id="sortOrder"
        className={controlStyles}
        value={sortOrder}
        onChange={(e) => onSortChange(e.target.value)}
      >
        <option value="desc">Newest first</option>
        <option value="asc">Oldest first</option>
      </select>

      <label className="sr-only" htmlFor="search">
        Search company or role
      </label>
      <input
        id="search"
        className={controlStyles}
        type="search"
        placeholder="Search company or role"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  )
}
