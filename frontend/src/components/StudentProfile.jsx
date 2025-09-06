import Avatar from './Avatar'

export default function StudentProfile({ student, onEdit }) {
  if (!student) return null

  const { fullName, dni, dateOfBirth, startYear, career, photoUrl } = student

  // Calcular edad a partir de fecha de nacimiento para mostrar información derivada
  const getAge = (dob) => {
    if (!dob) return null
    const today = new Date()
    const birth = new Date(dob)
    let age = today.getFullYear() - birth.getFullYear()
    const m = today.getMonth() - birth.getMonth()
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--
    return age
  }

  const safeDni = dni ? `${String(dni).slice(0, 2)}******` : '—'
  const age = getAge(dateOfBirth)

  return (
    <section className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 bg-white rounded-xl border border-emerald-100 shadow-sm">
      <Avatar src={photoUrl} name={fullName} size={72} />
      <div className="flex-1 w-full">
        <h2 className="text-lg font-semibold text-emerald-900 break-words">{fullName}</h2>
        <div className="mt-1 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm text-emerald-800">
          <div><span className="text-emerald-500">DNI:</span> {safeDni}</div>
          <div><span className="text-emerald-500">Edad:</span> {age ?? '—'}</div>
          <div><span className="text-emerald-500">Inicio:</span> {startYear ?? '—'}</div>
          <div className="break-words"><span className="text-emerald-500">Carrera:</span> {career || '—'}</div>
        </div>
      </div>
      {onEdit && (
        <>
          {/* Botón ícono solo en móvil */}
          <button
            type="button"
            onClick={onEdit}
            aria-label="Editar perfil"
            title="Editar perfil"
            className="sm:hidden self-end ml-auto p-2 rounded-lg border border-emerald-300 text-emerald-700 hover:bg-emerald-50"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 3.487a2.25 2.25 0 0 1 3.182 3.182L8.577 18.136a2.25 2.25 0 0 1-1.051.592l-3.017.69a.75.75 0 0 1-.886-.886l.69-3.017c.104-.454.33-.871.592-1.051L16.862 3.487z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="m15 5 4 4" />
            </svg>
          </button>

          {/* Botón con texto en sm+ */}
          <button
            type="button"
            onClick={onEdit}
            className="hidden sm:inline-flex sm:ml-auto px-3 py-2 text-sm rounded-lg border border-emerald-300 text-emerald-700 hover:bg-emerald-50"
          >
            Editar perfil
          </button>
        </>
      )}
    </section>
  )
}