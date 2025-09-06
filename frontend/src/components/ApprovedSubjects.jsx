// items: [{ id, name, year, grade, approvedAt }]
export default function ApprovedSubjects({ items = [] }) {
  return (
    <div className="bg-white rounded-xl border border-emerald-100 shadow-sm overflow-hidden">
      {/* Mostrar tabla accesible en desktop/tablet para mayor densidad de información */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="min-w-full divide-y divide-emerald-100">
          <thead className="bg-emerald-50">
            <tr>
              <Th>Materia</Th>
              <Th>Año</Th>
              <Th>Nota</Th>
              <Th>Fecha</Th>
              <Th>Estado</Th>
            </tr>
          </thead>
          <tbody className="divide-y divide-emerald-100">
            {items.length === 0 && (
              <tr>
                <td colSpan={5} className="p-4 text-sm text-emerald-700">No hay materias aprobadas.</td>
              </tr>
            )}
            {items.map((it) => (
              <tr key={it.id} className="hover:bg-emerald-50/40">
                <Td>{it.name}</Td>
                <Td>{it.year}</Td>
                <Td>
                  <span className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" />
                    {it.grade}
                  </span>
                </Td>
                <Td>{formatDate(it.approvedAt)}</Td>
                <Td>
                  <span className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" />
                    Aprobada
                  </span>
                </Td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mostrar tarjetas en móvil para optimizar legibilidad y uso táctil */}
      <div className="sm:hidden p-2 space-y-2">
        {items.length === 0 && (
          <div className="p-3 text-sm text-emerald-700">No hay materias aprobadas.</div>
        )}
        {items.map((it) => (
          <article key={it.id} className="rounded-lg border border-emerald-100 p-3 shadow-sm">
            <div className="font-medium text-emerald-900 break-words">{it.name}</div>
            <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-sm">
              <div>
                <dt className="text-emerald-600">Año</dt>
                <dd className="text-emerald-900">{it.year}</dd>
              </div>
              <div>
                <dt className="text-emerald-600">Nota</dt>
                <dd className="text-emerald-900">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" />
                    {it.grade}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-emerald-600">Fecha</dt>
                <dd className="text-emerald-900">{formatDate(it.approvedAt)}</dd>
              </div>
              <div>
                <dt className="text-emerald-600">Estado</dt>
                <dd className="text-emerald-900">Aprobada</dd>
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

function formatDate(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  if (isNaN(d.getTime())) return '—'
  return d.toLocaleDateString()
}