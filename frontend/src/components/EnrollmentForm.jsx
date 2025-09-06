import { useMemo, useState } from 'react'

// Esperar availableSubjects con forma: [{ id, name, code }]; validar selección y fecha futura antes de enviar
export default function EnrollmentForm({ availableSubjects = [], onSubmit }) {
  const [subjectId, setSubjectId] = useState('')
  const [examDate, setExamDate] = useState('')
  const [error, setError] = useState('')

  const sorted = useMemo(() => {
    return [...availableSubjects].sort((a, b) => a.name.localeCompare(b.name))
  }, [availableSubjects])

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    const selected = sorted.find((s) => String(s.id) === String(subjectId))
    if (!selected) {
      setError('Selecciona una materia válida.')
      return
    }
    if (!examDate) {
      setError('Selecciona una fecha válida.')
      return
    }
    const d = new Date(examDate)
    const now = new Date()
    if (isNaN(d.getTime()) || d < now) {
      setError('La fecha debe ser futura.')
      return
    }

    onSubmit?.({ subjectId: selected.id, examDate })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 bg-white p-4 rounded-xl border border-emerald-100 shadow-sm">
      {error && <p className="text-sm text-red-600 bg-red-50 border border-red-200 p-2 rounded-md">{error}</p>}

      <div>
        <label className="block text-sm font-medium text-emerald-800" htmlFor="subject">Materia</label>
        <select
          id="subject"
          name="subject"
          value={subjectId}
          onChange={(e) => setSubjectId(e.target.value)}
          required
          className="mt-1 w-full rounded-xl border border-emerald-200 bg-white/90 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
        >
          <option value="" disabled>Selecciona una materia</option>
          {sorted.map((s) => (
            <option key={s.id} value={s.id}>{s.name} — {s.code}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-emerald-800" htmlFor="examDate">Fecha de examen</label>
        <input
          id="examDate"
          name="examDate"
          type="date"
          value={examDate}
          onChange={(e) => setExamDate(e.target.value)}
          required
          className="mt-1 w-full rounded-xl border border-emerald-200 bg-white/90 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
        />
      </div>

      <button type="submit" className="w-full py-3 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700">
        Inscribirse
      </button>
    </form>
  )
}