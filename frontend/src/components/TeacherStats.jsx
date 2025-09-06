// Props: data = { averageGrade, passRate, enrolledCount, presentCount }
export default function TeacherStats({ data = {} }) {
  const { averageGrade = 0, passRate = 0, enrolledCount = 0, presentCount = 0 } = data
  const cards = [
    { label: 'Promedio general', value: averageGrade.toFixed(2) },
    { label: 'Aprobados', value: `${Math.round(passRate * 100)}%` },
    { label: 'Inscriptos', value: enrolledCount },
    { label: 'Presentes', value: presentCount },
  ]

  return (
    <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {cards.map((c) => (
        <div key={c.label} className="p-4 bg-white rounded-xl border border-emerald-100 shadow-sm">
          <div className="text-sm text-emerald-600">{c.label}</div>
          <div className="mt-1 text-2xl font-semibold text-emerald-900">{c.value}</div>
        </div>
      ))}
    </section>
  )
}