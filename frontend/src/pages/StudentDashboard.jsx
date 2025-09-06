import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppLayout from '../components/layout/AppLayout'
import StudentProfile from '../components/StudentProfile'
import SubjectList from '../components/SubjectList'
import EnrollmentForm from '../components/EnrollmentForm'
import ApprovedSubjects from '../components/ApprovedSubjects'
import PendingSubjects from '../components/PendingSubjects'

// Simulo datos locales para diseñar y probar el layout sin depender del backend.
// Evito exponer datos sensibles en UI pública (p.ej., DNI completo).
const mockStudent = {
  id: 1,
  fullName: 'Juan Pérez',
  dni: '12345678', // Evito exponer el DNI completo en la interfaz pública
  dateOfBirth: '2002-06-15',
  startYear: 2021,
  career: 'Ingeniería en Sistemas',
  photoUrl: '',
}

const mockSubjects = [
  { id: 1, name: 'Matemática I', code: 'MAT101', year: 1, status: 'aprobada' },
  { id: 2, name: 'Programación I', code: 'PRG101', year: 1, status: 'cursada', canEnroll: true },
  { id: 3, name: 'Física I', code: 'FIS101', year: 1, status: 'pendiente', canEnroll: true },
  { id: 4, name: 'Álgebra II', code: 'MAT201', year: 2, status: 'pendiente', canEnroll: true },
  { id: 5, name: 'Programación II', code: 'PRG201', year: 2, status: 'pendiente', canEnroll: true },
  { id: 6, name: 'Bases de Datos', code: 'BD301', year: 3, status: 'pendiente', canEnroll: true },
]

const mockApproved = [
  { id: 1, name: 'Matemática I', year: 1, grade: 8, approvedAt: '2023-12-20' },
]

const mockPending = [
  { id: 3, name: 'Física I', year: 1, status: 'por_cursar' },
  { id: 4, name: 'Álgebra II', year: 2, status: 'por_cursar' },
  { id: 6, name: 'Bases de Datos', year: 3, status: 'por_rendir' },
]

export default function StudentDashboard() {
  const navigate = useNavigate()
  const [student] = useState(mockStudent)
  const [subjects, setSubjects] = useState(mockSubjects)
  const approved = mockApproved
  const pending = mockPending

  // Calculo qué materias puedo inscribir (yo uso useMemo para evitar recomputar innecesariamente)
  const availableForEnrollment = useMemo(() => {
    return subjects.filter((s) => s.canEnroll && s.status !== 'aprobada')
  }, [subjects])

  // Manejo una inscripción de ejemplo (acá sólo simulo con alert)
  const handleEnroll = (subject) => {
    // Valido que no intente inscribir una materia no disponible
    if (!availableForEnrollment.find((s) => s.id === subject.id)) return
    alert(`Inscripción simulada a ${subject.name}`)
  }

  // Simulo el submit de la inscripción a examen
  const handleEnrollmentSubmit = ({ subjectId, examDate }) => {
    const subject = subjects.find((s) => s.id === subjectId)
    if (!subject) return
    alert(`Inscripto a ${subject.name} para el ${new Date(examDate).toLocaleDateString()}`)
  }

  // Defino las pestañas del panel del estudiante
  const tabs = [
    { key: 'subjects', label: 'Materias por año' },
    { key: 'enroll', label: 'Inscripción' },
    { key: 'approved', label: 'Aprobadas' },
    { key: 'pending', label: 'Pendientes' },
  ]
  const [active, setActive] = useState('subjects')

  // Uso el AppLayout modular para asegurar altura consistente del sidebar y header accesible
  return (
    <AppLayout
      institutionName="Universidad Ejemplo" // Muestro el nombre de la institución en el header
      logoSrc="/logo.png" // Reemplazar por la ruta real del logo cuando esté disponible
      sidebarTitle={`Bienvenido, ${student.fullName.split(' ')[0]}`} // Saludo breve en el encabezado del sidebar
      tabs={tabs}
      active={active}
      onTabChange={setActive}
      onLogout={() => navigate('/login')}
      title="Panel del Estudiante" // Título visible sólo en desktop dentro del main
    >
      {/* Muestro primero el perfil del estudiante */}
      <StudentProfile student={student} onEdit={() => alert('Editar perfil (placeholder)')} />

      {/* Renderizo cada sección según la pestaña activa */}
      {active === 'subjects' && (
        <SubjectList subjects={subjects} onEnroll={handleEnroll} />
      )}

      {active === 'enroll' && (
        <EnrollmentForm availableSubjects={availableForEnrollment} onSubmit={handleEnrollmentSubmit} />
      )}

      {active === 'approved' && (
        <ApprovedSubjects items={approved} />
      )}

      {active === 'pending' && (
        <PendingSubjects items={pending} />
      )}
    </AppLayout>
  )
}