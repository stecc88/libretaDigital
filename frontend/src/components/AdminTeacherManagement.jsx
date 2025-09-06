import { useMemo, useState } from 'react'

export default function AdminTeacherManagement({ teachers = [], subjects = [], onChange }) {
  const [form, setForm] = useState({ fullName: '', email: '' })
  const [selectedId, setSelectedId] = useState('')
  const [assigned, setAssigned] = useState([])

  const sortedTeachers = useMemo(() => [...teachers].sort((a, b) => a.fullName.localeCompare(b.fullName)), [teachers])

  const createTeacher = (e) => {
    e.preventDefault()
    if (!form.fullName || !form.email) return
    const next = [
      ...teachers,
      { id: Date.now(), fullName: form.fullName, email: form.email, active: true, subjects: [] },
    ]
    onChange?.(next, `Creó docente ${form.fullName}`)
    setForm({ fullName: '', email: '' })
  }

  const authorizeTeacher = () => {
    if (!selectedId) return
    const id = Number(selectedId)
    const next = teachers.map((t) => (t.id === id ? { ...t, subjects: assigned } : t))
    onChange?.(next, `Autorizó docente ${id} con materias [${assigned.join(', ')}]`)
  }

  const deactivateTeacher = (id) => {
    const next = teachers.map((t) => (t.id === id ? { ...t, active: false } : t))
    onChange?.(next, `Desactivó docente ${id}`)
  }

  return (
    <div className="space-y-6">
      <section className="bg-white p-4 rounded-xl border border-emerald-100 shadow-sm">
        <h2 className="text-lg font-semibold text-emerald-900 mb-3">Crear nuevo usuario docente</h2>
        <form onSubmit={createTeacher} className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input
            type="text"
            placeholder="Nombre completo"
            value={form.fullName}
            onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
            className="rounded-xl border border-emerald-200 px-4 py-3"
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            className="rounded-xl border border-emerald-200 px-4 py-3"
            required
          />
          <button className="rounded-xl bg-emerald-600 text-white px-4 py-3 hover:bg-emerald-700">Crear</button>
        </form>
      </section>

      <section className="bg-white p-4 rounded-xl border border-emerald-100 shadow-sm">
        <h2 className="text-lg font-semibold text-emerald-900 mb-3">Autorizar docente (asignar materias)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <select
            value={selectedId}
            onChange={(e) => {
              const id = e.target.value
              setSelectedId(id)
              const t = teachers.find((x) => String(x.id) === id)
              setAssigned(t ? t.subjects : [])
            }}
            className="rounded-xl border border-emerald-200 px-4 py-3"
          >
            <option value="">Selecciona docente</option>
            {sortedTeachers.map((t) => (
              <option key={t.id} value={t.id}>{t.fullName} {t.active ? '' : '(desactivado)'}</option>
            ))}
          </select>

          <div className="md:col-span-2">
            <div className="text-sm text-emerald-700 mb-1">Materias</div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {subjects.map((s) => (
                <label key={s.id} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={assigned.includes(s.id)}
                    onChange={(e) => {
                      const checked = e.target.checked
                      setAssigned((prev) => checked ? [...prev, s.id] : prev.filter((x) => x !== s.id))
                    }}
                  />
                  {s.name} ({s.code})
                </label>
              ))}
            </div>
          </div>

          <button onClick={authorizeTeacher} className="rounded-xl bg-emerald-600 text-white px-4 py-3 hover:bg-emerald-700">Autorizar</button>
        </div>
      </section>

      <section className="bg-white p-4 rounded-xl border border-emerald-100 shadow-sm">
        <h2 className="text-lg font-semibold text-emerald-900 mb-3">Docentes</h2>
        <div className="space-y-2">
          {sortedTeachers.map((t) => (
            <div key={t.id} className="flex items-center justify-between p-3 rounded-lg border border-emerald-100">
              <div>
                <div className="font-medium text-emerald-900">{t.fullName}</div>
                <div className="text-xs text-emerald-600">{t.email} · Materias: {t.subjects.length}</div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-1 text-xs rounded-full border ${t.active ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-gray-50 text-gray-700 border-gray-200'}`}>{t.active ? 'Activo' : 'Desactivado'}</span>
                {t.active && (
                  <button className="px-3 py-1 text-sm rounded-lg border border-rose-300 text-rose-700 hover:bg-rose-50" onClick={() => deactivateTeacher(t.id)}>Desactivar</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}