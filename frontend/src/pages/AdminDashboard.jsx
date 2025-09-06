import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminTeacherManagement from '../components/AdminTeacherManagement'
import AdminGradeAudit from '../components/AdminGradeAudit'
import AdminStudentCorrections from '../components/AdminStudentCorrections'
import AdminAcademicManagement from '../components/AdminAcademicManagement'
import AdminAuditLogs from '../components/AdminAuditLogs'
import AdminUserManagement from '../components/AdminUserManagement'
import AdminSystemSettings from '../components/AdminSystemSettings'
import { useToast } from '../components/ToastProvider'
import AppLayout from '../components/layout/AppLayout'

// Definir mocks para trabajar la UI sin depender del backend.
// Evitar exponer información sensible en datos de ejemplo.
const mockTeachers = [
  { id: 1, fullName: 'Prof. Ana Torres', email: 'ana@uni.edu', active: true, subjects: [1, 2] },
  { id: 2, fullName: 'Prof. Diego Ruiz', email: 'diego@uni.edu', active: true, subjects: [] },
]
const mockStudents = [
  { id: 1, fullName: 'Juan Pérez', dni: '12345678', dateOfBirth: '2002-06-15', startYear: 2021, career: 'Ing. Sistemas' },
  { id: 2, fullName: 'María Gómez', dni: '23456789', dateOfBirth: '2001-04-02', startYear: 2020, career: 'Ing. Sistemas' },
]
const mockSubjects = [
  { id: 1, name: 'Matemática I', code: 'MAT101', year: 1, prereqs: [] },
  { id: 2, name: 'Programación I', code: 'PRG101', year: 1, prereqs: [] },
  { id: 3, name: 'Bases de Datos', code: 'BD301', year: 3, prereqs: [2] },
]
const mockGradeLogs = [
  { id: 1, studentId: 1, studentName: 'Juan Pérez', subjectId: 2, subjectName: 'Programación I', grade: 7, datetime: '2025-06-10 14:35', teacherId: 1 },
]

export default function AdminDashboard() {
  const navigate = useNavigate()
  const toast = useToast()
  // Mantener estados centrales para trazabilidad y control de cambios
  const [teachers, setTeachers] = useState(mockTeachers)
  const [students, setStudents] = useState(mockStudents)
  const [subjects, setSubjects] = useState(mockSubjects)
  const [gradeLogs, setGradeLogs] = useState(mockGradeLogs)
  const [auditLogs, setAuditLogs] = useState([])

  // Registrar entradas de auditoría ante cambios relevantes
  const appendAudit = (entry) => {
    // entry: { type, actor, message, timestamp }
    setAuditLogs((prev) => [
      { id: prev.length + 1, timestamp: new Date().toISOString(), ...entry },
      ...prev,
    ])
  }

  // Definir pestañas del panel de administración
  const tabs = [
    { key: 'teachers', label: 'Gestión de docentes' },
    { key: 'auditGrades', label: 'Auditoría de notas' },
    { key: 'students', label: 'Corrección de estudiantes' },
    { key: 'academic', label: 'Gestión académica' },
    { key: 'logs', label: 'Panel de auditoría' },
    { key: 'users', label: 'Gestión de usuarios' },
    { key: 'settings', label: 'Configuración' },
  ]
  const [active, setActive] = useState('teachers')

  // Calcular métricas rápidas para mostrar en cabecera del panel
  const quickStats = useMemo(() => ({
    teachers: teachers.length,
    students: students.length,
    subjects: subjects.length,
    logs: auditLogs.length,
  }), [teachers, students, subjects, auditLogs])

  // Uso el AppLayout modular para mantener altura constante y accesibilidad
  return (
    <AppLayout
      institutionName="Universidad Ejemplo"
      logoSrc="/logo.png"
      sidebarTitle="Panel Admin — Libreta digital"
      tabs={tabs}
      active={active}
      onTabChange={setActive}
      onLogout={() => navigate('/login')}
      title="Panel de Administración"
    >
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard label="Docentes" value={quickStats.teachers} />
        <StatCard label="Estudiantes" value={quickStats.students} />
        <StatCard label="Materias" value={quickStats.subjects} />
        <StatCard label="Logs" value={quickStats.logs} />
      </section>

      {active === 'teachers' && (
        <AdminTeacherManagement
          teachers={teachers}
          subjects={subjects}
          onChange={(next, actionMsg) => { setTeachers(next); appendAudit({ type: 'teacher', actor: 'admin', message: actionMsg }); toast.add({ type: 'success', message: actionMsg }) }}
        />
      )}

      {active === 'auditGrades' && (
        <AdminGradeAudit
          gradeLogs={gradeLogs}
          onChange={(next, actionMsg, auditEntry) => { setGradeLogs(next); appendAudit(auditEntry || { type: 'grade', actor: 'admin', message: actionMsg }); toast.add({ type: 'info', message: actionMsg }) }}
        />
      )}

      {active === 'students' && (
        <AdminStudentCorrections
          students={students}
          onChange={(next, actionMsg) => { setStudents(next); appendAudit({ type: 'student', actor: 'admin', message: actionMsg }); toast.add({ type: 'success', message: actionMsg }) }}
        />
      )}

      {active === 'academic' && (
        <AdminAcademicManagement
          subjects={subjects}
          teachers={teachers}
          onChange={(next, actionMsg) => { setSubjects(next); appendAudit({ type: 'subject', actor: 'admin', message: actionMsg }); toast.add({ type: 'success', message: actionMsg }) }}
        />
      )}

      {active === 'logs' && (
        <AdminAuditLogs logs={auditLogs} />
      )}

      {active === 'users' && (
        <AdminUserManagement
          students={students}
          teachers={teachers}
          onAudit={(msg) => { appendAudit({ type: 'user', actor: 'admin', message: msg }); toast.add({ type: 'info', message: msg }) }}
        />
      )}

      {active === 'settings' && (
        <AdminSystemSettings onAudit={(msg) => appendAudit({ type: 'settings', actor: 'admin', message: msg })} />
      )}
    </AppLayout>
  )
}

function StatCard({ label, value }) {
  return (
    <div className="p-4 bg-white rounded-xl border border-emerald-100 shadow-sm">
      <div className="text-sm text-emerald-600">{label}</div>
      <div className="mt-1 text-2xl font-semibold text-emerald-900">{value}</div>
    </div>
  )
}