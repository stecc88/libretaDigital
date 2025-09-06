// items: [{ id, name, year, status: 'por_cursar'|'por_rendir' }]
export default function PendingSubjects({ items = [] }) {
  const grouped = items.reduce((acc, it) => {
    const key = it.year || 1
    acc[key] = acc[key] || []
    acc[key].push(it)
    return acc
  }, {})

  const years = Object.keys(grouped).sort((a, b) => Number(a) - Number(b))

  return (
    <div className="space-y-4">
      {years.length === 0 && (
        <p className="text-sm text-emerald-700">No hay materias pendientes.</p>
      )}

      {years.map((y) => (
        <section key={y} className="bg-white rounded-xl border border-emerald-100 shadow-sm">
          <header className="px-4 py-3 border-b border-emerald-100 font-semibold text-emerald-900">{y}º año</header>
          <ul className="p-4 space-y-2">
            {grouped[y].map((it) => (
              <li key={it.id} className="flex items-center justify-between p-3 rounded-lg border border-emerald-100">
                <div className="text-emerald-900">{it.name}</div>
                <span className={`px-2 py-1 text-xs rounded-full border ${
                  it.status === 'por_rendir'
                    ? 'bg-blue-50 text-blue-700 border-blue-200'
                    : 'bg-amber-50 text-amber-700 border-amber-200'
                }`}>
                  {it.status === 'por_rendir' ? 'Por rendir' : 'Por cursar'}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}