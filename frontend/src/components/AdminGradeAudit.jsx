import { useMemo, useState } from 'react'

// gradeLogs: [{ id, studentId, studentName, subjectId, subjectName, grade, datetime, teacherId }]
export default function AdminGradeAudit({ gradeLogs = [], onChange }) {
  const [filter, setFilter] = useState('')
  const [edit, setEdit] = useState(null) // { id, grade, reason }

  const filtered = useMemo(() => {
    if (!filter) return gradeLogs
    const f = filter.toLowerCase()
    return gradeLogs.filter((g) =>
      [g.studentName, g.subjectName, String(g.grade), g.datetime].some((v) => String(v).toLowerCase().includes(f))
    )
  }, [gradeLogs, filter])

  const openEdit = (row) => setEdit({ id: row.id, grade: row.grade, reason: '' })
  const closeEdit = () => setEdit(null)

  const saveEdit = (e) => {
    e.preventDefault()
    if (!edit) return
    if (!edit.reason || edit.reason.length < 5) return alert('Indica un motivo válido (≥ 5 caracteres).')
    const next = gradeLogs.map((g) => (g.id === edit.id ? { ...g, grade: Number(edit.grade) } : g))
    const msg = `Modificó nota en log ${edit.id} (motivo: ${edit.reason})`
    onChange?.(next, msg, { type: 'grade_edit', actor: 'admin', message: msg })
    closeEdit()
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <input
          type="text"
          placeholder="Buscar..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-xl border border-emerald-200 px-4 py-3 flex-1"
        />
      </div>

      <div className="bg-white rounded-xl border border-emerald-100 shadow-sm overflow-hidden">
        {/* Mostrar tabla en desktop/tablet para mayor densidad de información y acciones alineadas */}
        <div className="hidden sm:block overflow-x-auto">
          <table className="min-w-full divide-y divide-emerald-100">
            <thead className="bg-emerald-50">
              <tr>
                <Th>Estudiante</Th>
                <Th>Materia</Th>
                <Th>Nota</Th>
                <Th>Fecha y hora</Th>
                <Th>Acciones</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-100">
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-4 text-sm text-emerald-700">Sin resultados.</td>
                </tr>
              )}
              {filtered.map((row) => (
                <tr key={row.id} className="hover:bg-emerald-50/40">
                  <Td>{row.studentName}</Td>
                  <Td>{row.subjectName}</Td>
                  <Td>{row.grade}</Td>
                  <Td>{row.datetime}</Td>
                  <Td>
                    <button
                      className="px-3 py-1 text-sm rounded-lg border border-emerald-300 text-emerald-700 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                      onClick={() => openEdit(row)}
                    >Editar</button>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mostrar tarjetas en móvil para optimizar lectura y habilitar acciones táctiles */}
        <div className="sm:hidden p-2 space-y-2">
          {filtered.length === 0 && (
            <div className="p-3 text-sm text-emerald-700">Sin resultados.</div>
          )}
          {filtered.map((row) => (
            <article key={row.id} className="rounded-lg border border-emerald-100 p-3 shadow-sm">
              <div className="font-medium text-emerald-900 break-words">{row.studentName}</div>
              <div className="text-sm text-emerald-800">{row.subjectName}</div>
              <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-sm">
                <div>
                  <dt className="text-emerald-600">Nota</dt>
                  <dd className="text-emerald-900">{row.grade}</dd>
                </div>
                <div>
                  <dt className="text-emerald-600">Fecha</dt>
                  <dd className="text-emerald-900">{row.datetime}</dd>
                </div>
              </dl>
              <div className="mt-2">
                <button
                  className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-300 text-emerald-700 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                  onClick={() => openEdit(row)}
                >Editar</button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {edit && (
        <form onSubmit={saveEdit} className="bg-white p-4 rounded-xl border border-emerald-100 shadow-sm space-y-3">
          <h3 className="font-semibold text-emerald-900">Modificar nota (solicitud formal requerida)</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="text-sm text-emerald-700">Nueva nota</label>
              <input
                type="number"
                min={1}
                max={10}
                value={edit.grade}
                onChange={(e) => setEdit((p) => ({ ...p, grade: e.target.value }))}
                className="mt-1 rounded-xl border border-emerald-200 px-4 py-3 w-full"
                required
              />
            </div>
            <div className="md:col-span-2">
              <label className="text-sm text-emerald-700">Motivo</label>
              <input
                type="text"
                value={edit.reason}
                onChange={(e) => setEdit((p) => ({ ...p, reason: e.target.value }))}
                className="mt-1 rounded-xl border border-emerald-200 px-4 py-3 w-full"
                placeholder="Describa el motivo de la modificación"
                required
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white">Guardar</button>
            <button type="button" onClick={closeEdit} className="px-4 py-2 rounded-lg border border-emerald-300 text-emerald-700 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white">Cancelar</button>
          </div>
        </form>
      )}
    </div>
  )
}

function Th({ children }) {
  return <th className="px-4 py-3 text-left text-xs font-semibold text-emerald-900 uppercase tracking-wide">{children}</th>
}
function Td({ children }) {
  return <td className="px-4 py-3 text-sm text-emerald-800">{children}</td>
}