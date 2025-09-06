import { useState } from 'react'

export default function AdminUserManagement({ students = [], teachers = [], onAudit }) {
  const [newStudent, setNewStudent] = useState({ fullName: '', email: '', dni: '' })
  const [roleEdit, setRoleEdit] = useState({ userType: 'student', id: '', newRole: 'teacher' })
  const [resetPwd, setResetPwd] = useState({ userType: 'student', id: '' })

  const createStudent = (e) => {
    e.preventDefault()
    if (!newStudent.fullName || !newStudent.email) return
    onAudit?.(`Creó estudiante manualmente: ${newStudent.fullName}`)
    setNewStudent({ fullName: '', email: '', dni: '' })
  }

  const changeRole = (e) => {
    e.preventDefault()
    if (!roleEdit.id) return
    onAudit?.(`Editó rol: ${roleEdit.userType} ${roleEdit.id} -> ${roleEdit.newRole}`)
  }

  const resetPassword = (e) => {
    e.preventDefault()
    if (!resetPwd.id) return
    // Validación placeholder
    onAudit?.(`Reseteó contraseña para ${resetPwd.userType} ${resetPwd.id}`)
  }

  return (
    <div className="space-y-6">
      <section className="bg-white p-4 rounded-xl border border-emerald-100 shadow-sm">
        <h2 className="text-lg font-semibold text-emerald-900 mb-3">Crear estudiante manualmente</h2>
        <form onSubmit={createStudent} className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input className="rounded-xl border border-emerald-200 px-4 py-3" placeholder="Nombre y Apellido" value={newStudent.fullName} onChange={(e) => setNewStudent((p) => ({ ...p, fullName: e.target.value }))} required />
          <input type="email" className="rounded-xl border border-emerald-200 px-4 py-3" placeholder="Email" value={newStudent.email} onChange={(e) => setNewStudent((p) => ({ ...p, email: e.target.value }))} required />
          <input className="rounded-xl border border-emerald-200 px-4 py-3" placeholder="DNI (opcional)" value={newStudent.dni} onChange={(e) => setNewStudent((p) => ({ ...p, dni: e.target.value }))} />
          <button className="rounded-xl bg-emerald-600 text-white px-4 py-3 hover:bg-emerald-700">Crear</button>
        </form>
      </section>

      <section className="bg-white p-4 rounded-xl border border-emerald-100 shadow-sm">
        <h2 className="text-lg font-semibold text-emerald-900 mb-3">Editar roles</h2>
        <form onSubmit={changeRole} className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <select className="rounded-xl border border-emerald-200 px-4 py-3" value={roleEdit.userType} onChange={(e) => setRoleEdit((p) => ({ ...p, userType: e.target.value }))}>
            <option value="student">Estudiante</option>
            <option value="teacher">Docente</option>
          </select>
          <input className="rounded-xl border border-emerald-200 px-4 py-3" placeholder="ID usuario" value={roleEdit.id} onChange={(e) => setRoleEdit((p) => ({ ...p, id: e.target.value }))} />
          <select className="rounded-xl border border-emerald-200 px-4 py-3" value={roleEdit.newRole} onChange={(e) => setRoleEdit((p) => ({ ...p, newRole: e.target.value }))}>
            <option value="teacher">Promover a docente</option>
            <option value="revoke">Revocar acceso</option>
          </select>
          <button className="rounded-xl bg-emerald-600 text-white px-4 py-3 hover:bg-emerald-700">Aplicar</button>
        </form>
      </section>

      <section className="bg-white p-4 rounded-xl border border-emerald-100 shadow-sm">
        <h2 className="text-lg font-semibold text-emerald-900 mb-3">Resetear contraseñas</h2>
        <form onSubmit={resetPassword} className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <select className="rounded-xl border border-emerald-200 px-4 py-3" value={resetPwd.userType} onChange={(e) => setResetPwd((p) => ({ ...p, userType: e.target.value }))}>
            <option value="student">Estudiante</option>
            <option value="teacher">Docente</option>
          </select>
          <input className="rounded-xl border border-emerald-200 px-4 py-3" placeholder="ID usuario" value={resetPwd.id} onChange={(e) => setResetPwd((p) => ({ ...p, id: e.target.value }))} />
          <div className="md:col-span-2 flex items-center">
            <button className="rounded-xl bg-emerald-600 text-white px-4 py-3 hover:bg-emerald-700">Resetear</button>
          </div>
        </form>
      </section>
    </div>
  )
}