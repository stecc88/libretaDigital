// Props:
// - items: [{ id, fullName, dni, status: 'cursando'|'inscripto'|'aprobado', grade }]
// - filters: { year?: number, subjectId?: number, status?: string }
// - onFilterChange: (filters) => void
export default function StudentsBySubject({ items = [], filters = {}, onFilterChange }) {
  const states = [
    { value: '', label: 'Todos' },
    { value: 'cursando', label: 'Cursando' },
    { value: 'inscripto', label: 'Inscripto' },
    { value: 'aprobado', label: 'Aprobado' },
  ]

  const safeDni = (dni) => (dni ? `${String(dni).slice(0, 2)}******` : '—')

  return (
    <div className="bg-white rounded-xl border border-emerald-100 shadow-sm">
      <div className="p-4 border-b border-emerald-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <div>
          <label className="block text-sm font-medium text-emerald-800" htmlFor="filterStatus">Estado</label>
          <select
            id="filterStatus"
            className="mt-1 w-full rounded-xl border border-emerald-200 bg-white/90 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
            value={filters.status || ''}
            onChange={(e) => onFilterChange?.({ ...filters, status: e.target.value })}
          >
            {states.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
        {/* Agregar filtros adicionales (año, materia) cuando se integren fuentes de datos reales */}
        <div>
          <label className="block text-sm font-medium text-emerald-800">Año</label>
          <input
            type="number"
            min={1}
            max={5}
            value={filters.year || ''}
            onChange={(e) => onFilterChange?.({ ...filters, year: Number(e.target.value) || '' })}
            className="mt-1 w-full rounded-xl border border-emerald-200 bg-white/90 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
            placeholder="Todos"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-emerald-800">Materia (ID)</label>
          <input
            type="number"
            value={filters.subjectId || ''}
            onChange={(e) => onFilterChange?.({ ...filters, subjectId: Number(e.target.value) || '' })}
            className="mt-1 w-full rounded-xl border border-emerald-200 bg-white/90 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
            placeholder="Todos"
          />
        </div>
      </div>

      {/* Mostrar tabla en desktop/tablet para mayor densidad y escaneo rápido */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="min-w-full divide-y divide-emerald-100">
          <thead className="bg-emerald-50">
            <tr>
              <Th>Nombre y apellido</Th>
              <Th>DNI</Th>
              <Th>Estado</Th>
              <Th>Nota</Th>
            </tr>
          </thead>
          <tbody className="divide-y divide-emerald-100">
            {items.length === 0 && (
              <tr>
                <td colSpan={4} className="p-4 text-sm text-emerald-700">Sin resultados.</td>
              </tr>
            )}
            {items.map((s) => (
              <tr key={s.id} className="hover:bg-emerald-50/40">
                <Td>{s.fullName}</Td>
                <Td>{safeDni(s.dni)}</Td>
                <Td><StateBadge status={s.status} /></Td>
                <Td>{s.grade ?? '—'}</Td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Móvil: tarjetas */}
      <div className="sm:hidden p-2 space-y-2">
        {items.length === 0 && (
          <div className="p-3 text-sm text-emerald-700">Sin resultados.</div>
        )}
        {items.map((s) => (
          <article key={s.id} className="rounded-lg border border-emerald-100 p-3 shadow-sm">
            <div className="font-medium text-emerald-900 break-words">{s.fullName}</div>
            <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-sm">
              <div>
                <dt className="text-emerald-600">DNI</dt>
                <dd className="text-emerald-900">{safeDni(s.dni)}</dd>
              </div>
              <div>
                <dt className="text-emerald-600">Estado</dt>
                <dd className="text-emerald-900"><span className="inline-flex"><StateBadge status={s.status} /></span></dd>
              </div>
              <div>
                <dt className="text-emerald-600">Nota</dt>
                <dd className="text-emerald-900">{s.grade ?? '—'}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </div>
  )
}

function Th({ children }) {
  return <th className="px-4 py-3 text-left text-xs font-semibold text-emerald-900 uppercase tracking-wide">{children}</th>
}
function Td({ children }) {
  return <td className="px-4 py-3 text-sm text-emerald-800">{children}</td>
}
function StateBadge({ status }) {
  const map = {
    cursando: { text: 'Cursando', cls: 'bg-blue-50 text-blue-700 border-blue-200' },
    inscripto: { text: 'Inscripto', cls: 'bg-amber-50 text-amber-700 border-amber-200' },
    aprobado: { text: 'Aprobado', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  }
  const cfg = map[status] || { text: status, cls: 'bg-gray-50 text-gray-700 border-gray-200' }
  return <span className={`px-2 py-1 text-xs rounded-full border ${cfg.cls}`}>{cfg.text}</span>
}