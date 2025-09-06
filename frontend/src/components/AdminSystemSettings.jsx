import { useState } from 'react'

export default function AdminSystemSettings({ onAudit }) {
  const [settings, setSettings] = useState({
    academicYear: 2025,
    enrollmentStart: '',
    enrollmentEnd: '',
    message: '',
    brandName: 'Institución',
    primaryColor: '#059669',
  })

  const save = (e) => {
    e.preventDefault()
    onAudit?.(`Actualizó configuración general: ${JSON.stringify(settings)}`)
  }

  return (
    <form onSubmit={save} className="space-y-3 bg-white p-4 rounded-xl border border-emerald-100 shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="text-sm text-emerald-700">Año académico</label>
          <input type="number" className="mt-1 rounded-xl border border-emerald-200 px-4 py-3 w-full" value={settings.academicYear} onChange={(e) => setSettings((p) => ({ ...p, academicYear: Number(e.target.value) }))} />
        </div>
        <div>
          <label className="text-sm text-emerald-700">Inicio inscripción</label>
          <input type="date" className="mt-1 rounded-xl border border-emerald-200 px-4 py-3 w-full" value={settings.enrollmentStart} onChange={(e) => setSettings((p) => ({ ...p, enrollmentStart: e.target.value }))} />
        </div>
        <div>
          <label className="text-sm text-emerald-700">Fin inscripción</label>
          <input type="date" className="mt-1 rounded-xl border border-emerald-200 px-4 py-3 w-full" value={settings.enrollmentEnd} onChange={(e) => setSettings((p) => ({ ...p, enrollmentEnd: e.target.value }))} />
        </div>
        <div className="md:col-span-3">
          <label className="text-sm text-emerald-700">Mensaje institucional</label>
          <input type="text" className="mt-1 rounded-xl border border-emerald-200 px-4 py-3 w-full" value={settings.message} onChange={(e) => setSettings((p) => ({ ...p, message: e.target.value }))} />
        </div>
        <div>
          <label className="text-sm text-emerald-700">Nombre de institución</label>
          <input type="text" className="mt-1 rounded-xl border border-emerald-200 px-4 py-3 w-full" value={settings.brandName} onChange={(e) => setSettings((p) => ({ ...p, brandName: e.target.value }))} />
        </div>
        <div>
          <label className="text-sm text-emerald-700">Color primario</label>
          <input type="color" className="mt-1 rounded-xl border border-emerald-200 px-4 py-3 w-full" value={settings.primaryColor} onChange={(e) => setSettings((p) => ({ ...p, primaryColor: e.target.value }))} />
        </div>
      </div>

      <button className="w-full py-3 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700">Guardar configuración</button>
    </form>
  )
}