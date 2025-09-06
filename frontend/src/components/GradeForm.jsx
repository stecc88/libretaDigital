import { useMemo, useState } from 'react'

// Props:
// - students: [{id, fullName}]
// - subjects: [{id, name, code}]
// - onSave: ({ studentId, subjectId, grade, examDate }) => void
export default function GradeForm({ students = [], subjects = [], onSave }) {
  const [studentId, setStudentId] = useState('')
  const [subjectId, setSubjectId] = useState('')
  const [grade, setGrade] = useState('')
  const [examDate, setExamDate] = useState('')
  const [error, setError] = useState('')

  const sortedStudents = useMemo(() => [...students].sort((a, b) => a.fullName.localeCompare(b.fullName)), [students])
  const sortedSubjects = useMemo(() => [...subjects].sort((a, b) => a.name.localeCompare(b.name)), [subjects])

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!studentId) return setError('Selecciona un estudiante.')
    if (!subjectId) return setError('Selecciona una materia.')
    const g = Number(grade)
    if (!Number.isFinite(g) || g < 1 || g > 10) return setError('La nota debe estar entre 1 y 10.')
    if (!examDate) return setError('Selecciona la fecha de examen.')

    onSave?.({ studentId: Number(studentId), subjectId: Number(subjectId), grade: g, examDate })

    // Reset parcial
    setGrade('')
    setExamDate('')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 bg-white p-4 rounded-xl border border-emerald-100 shadow-sm">
      {error && <p role="alert" aria-live="assertive" className="text-sm text-red-600 bg-red-50 border border-red-200 p-2 rounded-md">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-emerald-800" htmlFor="student">Estudiante</label>
          <select
            id="student"
            name="student"
            aria-label="Seleccionar estudiante"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            required
            className="mt-1 w-full rounded-xl border border-emerald-200 bg-white/90 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
          >
            <option value="" disabled>Selecciona un estudiante</option>
            {sortedStudents.map((s) => (
              <option key={s.id} value={s.id}>{s.fullName}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-emerald-800" htmlFor="subject">Materia</label>
          <select
            id="subject"
            name="subject"
            aria-label="Seleccionar materia"
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            required
            className="mt-1 w-full rounded-xl border border-emerald-200 bg-white/90 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
          >
            <option value="" disabled>Selecciona una materia</option>
            {sortedSubjects.map((s) => (
              <option key={s.id} value={s.id}>{s.name} — {s.code}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-emerald-800" htmlFor="grade">Nota (1-10)</label>
          <input
            id="grade"
            name="grade"
            type="number"
            min={1}
            max={10}
            aria-describedby="gradeHelp"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            required
            className="mt-1 w-full rounded-xl border border-emerald-200 bg-white/90 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
          />
          <p id="gradeHelp" className="sr-only">Ingrese un número entre 1 y 10</p>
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
      </div>

      <button type="submit" className="w-full py-3 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700">Guardar nota</button>
    </form>
  )
}