import { useMemo, useState } from 'react'

export default function AdminAcademicManagement({ subjects = [], teachers = [], onChange }) {
  const [form, setForm] = useState({ name: '', code: '', year: 1 })
  const [selectedId, setSelectedId] = useState('')
  const [prereqs, setPrereqs] = useState([])
  const [assign, setAssign] = useState({ subjectId: '', teacherId: '' })

  const sortedSubjects = useMemo(() => [...subjects].sort((a, b) => a.year - b.year || a.name.localeCompare(b.name)), [subjects])

  const createSubject = (e) => {
    e.preventDefault()
    if (!form.name || !form.code) return
    const next = [...subjects, { id: Date.now(), name: form.name, code: form.code, year: Number(form.year), prereqs: [] }]
    onChange?.(next, `Creó materia ${form.name}`)
    setForm({ name: '', code: '', year: 1 })
  }

  const selectSubject = (id) => {
    setSelectedId(id)
    const s = subjects.find((x) => String(x.id) === id)
    setPrereqs(s?.prereqs || [])
  }

  const savePrereqs = () => {
    if (!selectedId) return
    const id = Number(selectedId)
    const next = subjects.map((s) => (s.id === id ? { ...s, prereqs } : s))
    onChange?.(next, `Actualizó correlatividades de materia ${id}`)
  }

  const assignSubject = () => {
    const sId = Number(assign.subjectId)
    const tId = Number(assign.teacherId)
    if (!sId || !tId) return
    const nextTeachers = teachers.map((t) => (t.id === tId ? { ...t, subjects: Array.from(new Set([...(t.subjects || []), sId])) } : t))
    onChange?.(subjects, `Asignó materia ${sId} al docente ${tId}`)
  }

  return (
    <div className="space-y-6">
      <section className="bg-white p-4 rounded-xl border border-emerald-100 shadow-sm">
        <h2 className="text-lg font-semibold text-emerald-900 mb-3">Crear materia</h2>
        <form onSubmit={createSubject} className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input className="rounded-xl border border-emerald-200 px-4 py-3" placeholder="Nombre" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} required />
          <input className="rounded-xl border border-emerald-200 px-4 py-3" placeholder="Código" value={form.code} onChange={(e) => setForm((p) => ({ ...p, code: e.target.value }))} required />
          <input type="number" min={1} max={5} className="rounded-xl border border-emerald-200 px-4 py-3" placeholder="Año" value={form.year} onChange={(e) => setForm((p) => ({ ...p, year: e.target.value }))} required />
          <button className="rounded-xl bg-emerald-600 text-white px-4 py-3 hover:bg-emerald-700">Crear</button>
        </form>
      </section>

      <section className="bg-white p-4 rounded-xl border border-emerald-100 shadow-sm">
        <h2 className="text-lg font-semibold text-emerald-900 mb-3">Correlatividades y requisitos</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <select value={selectedId} onChange={(e) => selectSubject(e.target.value)} className="rounded-xl border border-emerald-200 px-4 py-3">
            <option value="">Selecciona materia</option>
            {sortedSubjects.map((s) => (
              <option key={s.id} value={s.id}>{s.name} — {s.code}</option>
            ))}
          </select>

          <div className="md:col-span-2">
            <div className="text-sm text-emerald-700 mb-1">Requisitos (correlativas)</div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {sortedSubjects.map((s) => (
                <label key={s.id} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={prereqs.includes(s.id)}
                    onChange={(e) => {
                      const checked = e.target.checked
                      setPrereqs((prev) => checked ? [...prev, s.id] : prev.filter((x) => x !== s.id))
                    }}
                  />
                  {s.name}
                </label>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-3">
          <button onClick={savePrereqs} className="rounded-xl bg-emerald-600 text-white px-4 py-2 hover:bg-emerald-700">Guardar</button>
        </div>
      </section>

      <section className="bg-white p-4 rounded-xl border border-emerald-100 shadow-sm">
        <h2 className="text-lg font-semibold text-emerald-900 mb-3">Asignar materia a docente</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <select value={assign.subjectId} onChange={(e) => setAssign((p) => ({ ...p, subjectId: e.target.value }))} className="rounded-xl border border-emerald-200 px-4 py-3">
            <option value="">Materia</option>
            {sortedSubjects.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
          <select value={assign.teacherId} onChange={(e) => setAssign((p) => ({ ...p, teacherId: e.target.value }))} className="rounded-xl border border-emerald-200 px-4 py-3">
            <option value="">Docente</option>
            {teachers.map((t) => (
              <option key={t.id} value={t.id}>{t.fullName}</option>
            ))}
          </select>
          <button onClick={assignSubject} className="rounded-xl bg-emerald-600 text-white px-4 py-3 hover:bg-emerald-700">Asignar</button>
        </div>
      </section>
    </div>
  )
}