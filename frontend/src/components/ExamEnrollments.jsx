// Props:
// - items: [{ id, studentName, dni, subjectName, examDate, status: 'inscripto'|'presente'|'ausente' }]
// - onConfirm: (id) => void
// - onAbsent: (id) => void
export default function ExamEnrollments({ items = [], onConfirm, onAbsent }) {
  const safeDni = (dni) => (dni ? `${String(dni).slice(0, 2)}******` : '—')
  return (
    <div className="bg-white rounded-xl border border-emerald-100 shadow-sm overflow-hidden">
      {/* Mostrar tabla en desktop/tablet para mayor densidad y control de acciones */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="min-w-full divide-y divide-emerald-100 text-sm sm:text-base">
          <thead className="bg-emerald-50">
            <tr>
              <Th>Estudiante</Th>
              <Th>DNI</Th>
              <Th>Materia</Th>
              <Th>Fecha</Th>
              <Th>Estado</Th>
              <Th>Acciones</Th>
            </tr>
          </thead>
          <tbody className="divide-y divide-emerald-100">
            {items.length === 0 && (
              <tr>
                <td colSpan={6} className="p-4 text-sm text-emerald-700">No hay inscripciones.</td>
              </tr>
            )}
            {items.map((it) => (
              <tr key={it.id} className="hover:bg-emerald-50/40">
                <Td>{it.studentName}</Td>
                <Td>{safeDni(it.dni)}</Td>
                <Td>{it.subjectName}</Td>
                <Td>{new Date(it.examDate).toLocaleDateString()}</Td>
                <Td>
                  <span className={`px-2 py-1 text-xs rounded-full border ${
                    it.status === 'presente'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : it.status === 'ausente'
                      ? 'bg-rose-50 text-rose-700 border-rose-200'
                      : 'bg-amber-50 text-amber-700 border-amber-200'
                  }`}>
                    {it.status}
                  </span>
                </Td>
                <Td>
                  <div className="flex gap-2">
                    <button
                      className="px-3 py-1 text-sm rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
                      onClick={() => onConfirm?.(it.id)}
                    >Confirmar</button>
                    <button
                      className="px-3 py-1 text-sm rounded-lg border border-rose-300 text-rose-700 hover:bg-rose-50"
                      onClick={() => onAbsent?.(it.id)}
                    >Ausente</button>
                  </div>
                </Td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mostrar tarjetas en móvil para optimizar legibilidad y accesibilidad táctil */}
      <div className="sm:hidden p-2 space-y-2">
        {items.length === 0 && (
          <div className="p-3 text-sm text-emerald-700">No hay inscripciones.</div>
        )}
        {items.map((it) => (
          <article key={it.id} className="rounded-lg border border-emerald-100 p-3 shadow-sm">
            <div className="font-medium text-emerald-900 break-words">{it.subjectName}</div>
            <div className="text-sm text-emerald-800">{it.studentName} — {safeDni(it.dni)}</div>
            <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-sm">
              <div>
                <dt className="text-emerald-600">Fecha</dt>
                <dd className="text-emerald-900">{new Date(it.examDate).toLocaleDateString()}</dd>
              </div>
              <div>
                <dt className="text-emerald-600">Estado</dt>
                <dd className="text-emerald-900 capitalize">{it.status}</dd>
              </div>
            </dl>
            <div className="mt-2 flex gap-2">
              <button
                className="flex-1 px-3 py-2 text-sm rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                onClick={() => onConfirm?.(it.id)}
              >Confirmar</button>
              <button
                className="flex-1 px-3 py-2 text-sm rounded-lg border border-rose-300 text-rose-700 hover:bg-rose-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                onClick={() => onAbsent?.(it.id)}
              >Ausente</button>
            </div>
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