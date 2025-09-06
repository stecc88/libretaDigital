import { useMemo, useState } from 'react'

export default function AdminStudentCorrections({ students = [], onChange }) {
  const sorted = useMemo(() => [...students].sort((a, b) => a.fullName.localeCompare(b.fullName)), [students])
  const [selectedId, setSelectedId] = useState('')
  const [form, setForm] = useState({ fullName: '', dni: '', dateOfBirth: '', startYear: '', career: '', reason: '' })

  const selectStudent = (id) => {
    setSelectedId(id)
    const s = students.find((x) => String(x.id) === id)
    setForm({
      fullName: s?.fullName || '',
      dni: s?.dni || '',
      dateOfBirth: s?.dateOfBirth || '',
      startYear: s?.startYear || '',
      career: s?.career || '',
      reason: '',
    })
  }

  const save = (e) => {
    e.preventDefault()
    if (!selectedId) return
    if (!form.reason || form.reason.length < 5) return window?.dispatchEvent(new CustomEvent('toast', { detail: { type: 'error', message: 'Indica un motivo válido (≥ 5 caracteres).' } }))
    const id = Number(selectedId)
    const next = students.map((s) => (s.id === id ? { ...s, ...form } : s))
    onChange?.(next, `Corrigió datos del estudiante ${id} (motivo: ${form.reason})`)
  }

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-xl border border-emerald-100 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <select value={selectedId} onChange={(e) => selectStudent(e.target.value)} className="rounded-xl border border-emerald-200 px-4 py-3">
            <option value="">Selecciona estudiante</option>
            {sorted.map((s) => (
              <option key={s.id} value={s.id}>{s.fullName}</option>
            ))}
          </select>

          <input className="rounded-xl border border-emerald-200 px-4 py-3" placeholder="Nombre y Apellido" value={form.fullName} onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))} />
          <input className="rounded-xl border border-emerald-200 px-4 py-3" placeholder="DNI" value={form.dni} onChange={(e) => setForm((p) => ({ ...p, dni: e.target.value }))} />
          <input type="date" className="rounded-xl border border-emerald-200 px-4 py-3" value={form.dateOfBirth} onChange={(e) => setForm((p) => ({ ...p, dateOfBirth: e.target.value }))} />
          <input type="number" className="rounded-xl border border-emerald-200 px-4 py-3" placeholder="Año de inicio" value={form.startYear} onChange={(e) => setForm((p) => ({ ...p, startYear: e.target.value }))} />
          <input className="rounded-xl border border-emerald-200 px-4 py-3" placeholder="Carrera" value={form.career} onChange={(e) => setForm((p) => ({ ...p, career: e.target.value }))} />
          <input className="md:col-span-3 rounded-xl border border-emerald-200 px-4 py-3" placeholder="Motivo de la corrección (requerido)" value={form.reason} onChange={(e) => setForm((p) => ({ ...p, reason: e.target.value }))} />
        </div>
        <div className="mt-3">
          <button onClick={save} className="rounded-xl bg-emerald-600 text-white px-4 py-3 hover:bg-emerald-700">Guardar cambios</button>
        </div>
      </div>

      <div className="text-sm text-emerald-700">Las correcciones requieren una solicitud formal (estudiante → docente → admin). Se registra motivo y fecha.</div>
    </div>
  )
}