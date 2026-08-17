export default function DriverFilters({ teams, filter, setFilter, sort, setSort, search, setSearch }) {
  return (
    <div className="flex flex-wrap gap-3 mb-6">
      <input
        type="text"
        placeholder="Search driver..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="flex-1 min-w-48 px-3 py-2 rounded text-sm font-mono"
        style={{
          background: 'var(--bg-elevated)',
          border: '1px solid var(--border)',
          color: 'var(--text-primary)',
          outline: 'none',
        }}
        onFocus={e => (e.target.style.borderColor = 'var(--border-bright)')}
        onBlur={e => (e.target.style.borderColor = 'var(--border)')}
      />
      <select
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="px-3 py-2 rounded text-sm font-mono"
        style={{
          background: 'var(--bg-elevated)',
          border: '1px solid var(--border)',
          color: 'var(--text-primary)',
        }}
      >
        <option value="">All Teams</option>
        {teams.map(t => (
          <option key={t.id} value={t.id}>{t.shortName}</option>
        ))}
      </select>
      <select
        value={sort}
        onChange={e => setSort(e.target.value)}
        className="px-3 py-2 rounded text-sm font-mono"
        style={{
          background: 'var(--bg-elevated)',
          border: '1px solid var(--border)',
          color: 'var(--text-primary)',
        }}
      >
        <option value="points">Sort: Points</option>
        <option value="name">Sort: Name</option>
        <option value="number">Sort: Number</option>
      </select>
    </div>
  );
}
