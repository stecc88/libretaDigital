export default function AdminAuditLogs({ logs = [] }) {
  return (
    <div className="bg-white rounded-xl border border-emerald-100 shadow-sm overflow-hidden">
      {/* Mostrar tabla en desktop/tablet para mayor densidad de información */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="min-w-full divide-y divide-emerald-100">
          <thead className="bg-emerald-50">
            <tr>
              <Th>Fecha</Th>
              <Th>Tipo</Th>
              <Th>Actor</Th>
              <Th>Detalle</Th>
            </tr>
          </thead>
          <tbody className="divide-y divide-emerald-100">
            {logs.length === 0 && (
              <tr>
                <td colSpan={4} className="p-4 text-sm text-emerald-700">Sin registros.</td>
              </tr>
            )}
            {logs.map((l) => (
              <tr key={l.id} className="hover:bg-emerald-50/40">
                <Td>{new Date(l.timestamp).toLocaleString()}</Td>
                <Td>{l.type}</Td>
                <Td>{l.actor}</Td>
                <Td>{l.message}</Td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mostrar tarjetas en móvil para mejorar legibilidad y navegación táctil */}
      <div className="sm:hidden p-2 space-y-2">
        {logs.length === 0 && (
          <div className="p-3 text-sm text-emerald-700">Sin registros.</div>
        )}
        {logs.map((l) => (
          <article key={l.id} className="rounded-lg border border-emerald-100 p-3 shadow-sm">
            <div className="text-xs text-emerald-600">{new Date(l.timestamp).toLocaleString()}</div>
            <div className="mt-1 font-medium text-emerald-900">{l.type} — {l.actor}</div>
            <p className="mt-1 text-sm text-emerald-900 break-words">{l.message}</p>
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