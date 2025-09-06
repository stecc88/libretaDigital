import { useMemo, useState } from 'react'

// Esperar subject con forma: { id, name, code, year, status: 'cursada'|'aprobada'|'pendiente', canEnroll?: boolean }; agrupar por año y habilitar inscripción si corresponde
export default function SubjectList({ subjects = [], onEnroll }) {
  const [activeYear, setActiveYear] = useState(1)

  const grouped = useMemo(() => {
    const out = { 1: [], 2: [], 3: [], 4: [], 5: [] }
    subjects.forEach((s) => {
      if (out[s.year]) out[s.year].push(s)
    })
    return out
  }, [subjects])

  const years = [1, 2, 3, 4, 5]

  return (
    <section className="bg-white rounded-xl border border-emerald-100 shadow-sm">
      <div className="flex border-b border-emerald-100">
        {years.map((y) => (
          <button
            key={y}
            className={`flex-1 py-3 text-sm font-medium ${activeYear === y ? 'text-emerald-700 border-b-2 border-emerald-500 bg-emerald-50' : 'text-emerald-700 hover:bg-emerald-50'}`}
            onClick={() => setActiveYear(y)}
          >
            {y}º año
          </button>
        ))}
      </div>

      <div className="p-4 space-y-2">
        {(grouped[activeYear] || []).length === 0 && (
          <p className="text-sm text-emerald-700">Sin materias para este año.</p>
        )}

        {(grouped[activeYear] || []).map((s) => (
          <div key={s.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 rounded-lg border border-emerald-100">
            <div>
              <div className="font-medium text-emerald-900 break-words">{s.name}</div>
              <div className="text-xs text-emerald-600">Código: {s.code}</div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <StatusPill status={s.status} />
              {s.canEnroll && s.status !== 'aprobada' && (
                <button
                  className="px-3 py-1 text-sm rounded-lg border border-emerald-300 text-emerald-700 hover:bg-emerald-50"
                  onClick={() => onEnroll?.(s)}
                >
                  Inscribirse
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function StatusPill({ status }) {
  const map = {
    cursada: { text: 'Cursada', cls: 'bg-blue-50 text-blue-700 border-blue-200' },
    aprobada: { text: 'Aprobada', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    pendiente: { text: 'Pendiente', cls: 'bg-amber-50 text-amber-700 border-amber-200' },
  }
  const cfg = map[status] || map.pendiente
  return <span className={`px-2 py-1 text-xs rounded-full border ${cfg.cls}`}>{cfg.text}</span>
}