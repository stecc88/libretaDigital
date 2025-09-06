import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useToast } from '../components/ToastProvider'
import AppLayout from '../components/layout/AppLayout'
import GradeForm from '../components/GradeForm'
import StudentsBySubject from '../components/StudentsBySubject'
import ExamEnrollments from '../components/ExamEnrollments'
import TeacherStats from '../components/TeacherStats'

// Simulo datos locales para trabajar el layout de forma independiente del backend.
const mockStudents = [
  { id: 1, fullName: 'Juan Pérez', dni: '12345678' },
  { id: 2, fullName: 'María Gómez', dni: '23456789' },
  { id: 3, fullName: 'Luis Rodríguez', dni: '34567890' },
]

const mockSubjects = [
  { id: 1, name: 'Matemática I', code: 'MAT101', year: 1 },
  { id: 2, name: 'Programación I', code: 'PRG101', year: 1 },
  { id: 3, name: 'Bases de Datos', code: 'BD301', year: 3 },
]

const mockStudentsBySubject = [
  { id: 1, fullName: 'Juan Pérez', dni: '12345678', status: 'cursando', grade: 7, subjectId: 2, year: 1 },
  { id: 2, fullName: 'María Gómez', dni: '23456789', status: 'inscripto', grade: null, subjectId: 2, year: 1 },
  { id: 3, fullName: 'Luis Rodríguez', dni: '34567890', status: 'aprobado', grade: 9, subjectId: 1, year: 1 },
]

const mockExamEnrollments = [
  { id: 1, studentName: 'Juan Pérez', dni: '12345678', subjectName: 'Programación I', examDate: '2025-12-10', status: 'inscripto' },
  { id: 2, studentName: 'María Gómez', dni: '23456789', subjectName: 'Programación I', examDate: '2025-12-10', status: 'inscripto' },
]

export default function TeacherDashboard() {
  const navigate = useNavigate()
  const toast = useToast()
  const [students] = useState(mockStudents)
  const [subjects] = useState(mockSubjects)
  const [studentsBySubject, setStudentsBySubject] = useState(mockStudentsBySubject)
  const [examEnrollments, setExamEnrollments] = useState(mockExamEnrollments)

  // Mantengo filtros locales para listar estudiantes por materia
  const [filters, setFilters] = useState({ status: '', year: '', subjectId: '' })

  // Filtro según los criterios activos
  const filtered = useMemo(() => {
    return studentsBySubject.filter((it) => {
      if (filters.status && it.status !== filters.status) return false
      if (filters.year && Number(it.year) !== Number(filters.year)) return false
      if (filters.subjectId && Number(it.subjectId) !== Number(filters.subjectId)) return false
      return true
    })
  }, [studentsBySubject, filters])

  // Calculo estadísticas rápidas para el panel del docente
  const stats = useMemo(() => {
    const list = filtered
    const grades = list.map((it) => it.grade).filter((g) => typeof g === 'number')
    const averageGrade = grades.length ? grades.reduce((a, b) => a + b, 0) / grades.length : 0
    const approved = list.filter((it) => it.status === 'aprobado').length
    const enrolledCount = examEnrollments.length
    const presentCount = examEnrollments.filter((e) => e.status === 'presente').length
    const passRate = list.length ? approved / list.length : 0
    return { averageGrade, passRate, enrolledCount, presentCount }
  }, [filtered, examEnrollments])

  // Guardo nota y actualizo estado local (simulado)
  const handleSaveGrade = ({ studentId, subjectId, grade }) => {
    setStudentsBySubject((prev) => prev.map((it) => {
      if (it.id === studentId && it.subjectId === subjectId) {
        return { ...it, grade, status: grade >= 6 ? 'aprobado' : it.status }
      }
      return it
    }))
    toast.add({ type: 'success', message: 'Nota guardada' })
  }

  // Confirmo asistencia o marco ausente en inscripciones a examen
  const confirmAttendance = (id) => {
    setExamEnrollments((prev) => prev.map((e) => (e.id === id ? { ...e, status: 'presente' } : e)))
    toast.add({ type: 'success', message: 'Asistencia confirmada' })
  }
  const markAbsent = (id) => {
    setExamEnrollments((prev) => prev.map((e) => (e.id === id ? { ...e, status: 'ausente' } : e)))
    toast.add({ type: 'info', message: 'Marcado como ausente' })
  }

  // Defino pestañas del panel del docente
  const tabs = [
    { key: 'grade', label: 'Cargar nota' },
    { key: 'list', label: 'Estudiantes por materia' },
    { key: 'enrollments', label: 'Inscripciones a exámenes' },
    { key: 'stats', label: 'Estadísticas' },
  ]
  const [active, setActive] = useState('grade')

  // Uso AppLayout para mantener sidebar con altura constante y header accesible
  return (
    <AppLayout
      institutionName="Universidad Ejemplo"
      logoSrc="/logo.png"
      sidebarTitle="Panel Docente"
      tabs={tabs}
      active={active}
      onTabChange={setActive}
      onLogout={() => navigate('/login')}
      title="Panel Docente"
    >
      {active === 'grade' && (
        <GradeForm students={students} subjects={subjects} onSave={handleSaveGrade} />
      )}

      {active === 'list' && (
        <StudentsBySubject items={filtered} filters={filters} onFilterChange={setFilters} />
      )}

      {active === 'enrollments' && (
        <ExamEnrollments items={examEnrollments} onConfirm={confirmAttendance} onAbsent={markAbsent} />
      )}

      {active === 'stats' && (
        <TeacherStats data={stats} />
      )}
    </AppLayout>
  )
}