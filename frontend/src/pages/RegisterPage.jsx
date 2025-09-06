import { useState } from 'react'
import { Link } from 'react-router-dom'
import TextInput from '../components/TextInput'
import Button from '../components/Button'
import AuthCard from '../components/AuthCard'
import { registerWithEmail } from '../services/authService'
import AuthLayout from '../components/layout/AuthLayout'

// Calcular edad a partir de fecha de nacimiento
function getAgeFromDate(dateStr) {
  if (!dateStr) return 0
  const today = new Date()
  const dob = new Date(dateStr)
  let age = today.getFullYear() - dob.getFullYear()
  const m = today.getMonth() - dob.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
    age--
  }
  return age
}

// Documentar flujo de registro con comentarios técnicos en infinitivo
export default function RegisterPage() {
  // Capturar datos básicos del usuario
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  // Capturar datos adicionales y opcionales
  const [phone, setPhone] = useState('')
  const [dateOfBirth, setDateOfBirth] = useState('')
  const [country, setCountry] = useState('')
  const [gender, setGender] = useState('')
  const [photoFile, setPhotoFile] = useState(null)
  const [termsAccepted, setTermsAccepted] = useState(false)

  // Mantener estado de UI separado para feedback y control de envío
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const MIN_AGE = 18 // Ajustar edad mínima según requisitos de negocio

  // Validar y enviar formulario de registro; asegurar consistencia de datos y requisitos mínimos
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // Aplicar validaciones de formulario previas al envío
    if (!termsAccepted) {
      setError('Debes aceptar los Términos y Condiciones.')
      return
    }
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.')
      return
    }
    const age = getAgeFromDate(dateOfBirth)
    if (age < MIN_AGE) {
      setError(`Debes tener al menos ${MIN_AGE} años.`)
      return
    }
    if (!country) {
      setError('Selecciona tu país o ubicación.')
      return
    }

    // Validación simple de teléfono si se proporciona
    if (phone && phone.replace(/\D/g, '').length < 7) {
      setError('Número de teléfono inválido.')
      return
    }

    setLoading(true)
    try {
      // Omitir subida de foto en placeholder; enviar solo nombre de archivo cuando corresponda
      const payload = {
        name,
        username,
        email,
        password,
        phone,
        dateOfBirth,
        country,
        gender,
        photoName: photoFile ? photoFile.name : null,
        termsAccepted,
      }

      await registerWithEmail(payload)
      alert('Registro simulado OK. Te enviamos un correo para verificar tu cuenta (placeholder).')
    } catch (err) {
      console.error(err)
      setError('Error al registrarse')
    } finally {
      setLoading(false)
    }
  }

  const countries = [
    'Argentina',
    'Chile',
    'Colombia',
    'España',
    'México',
    'Perú',
    'Uruguay',
    'Otro',
  ]

  const genders = [
    { value: '', label: 'Selecciona una opción (opcional)' },
    { value: 'male', label: 'Masculino' },
    { value: 'female', label: 'Femenino' },
    { value: 'other', label: 'Otro' },
    { value: 'na', label: 'Prefiero no decirlo' },
  ]

  // Yo uso el AuthLayout para reutilizar el header y el fondo en pantallas públicas
  return (
    <AuthLayout institutionName="Universidad Ejemplo" logoSrc="/logo.png">
      <AuthCard
        title="Crear cuenta"
        footer={
          <p>
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" className="text-emerald-700 hover:text-emerald-800 hover:underline underline-offset-2">Inicia sesión</Link>
          </p>
        }
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 p-2 rounded-md">{error}</p>
          )}

          <TextInput
            label="Nombre"
            name="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Tu nombre"
            autoComplete="name"
          />

          <TextInput
            label="Nombre de usuario"
            name="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            placeholder="Tu identificador público"
            autoComplete="username"
          />

          <TextInput
            label="Correo electrónico"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="tu@correo.com"
            autoComplete="email"
          />

          <TextInput
            label="Contraseña"
            name="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="********"
            autoComplete="new-password"
          />

          <TextInput
            label="Confirmación de contraseña"
            name="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            placeholder="********"
            autoComplete="new-password"
          />

          <TextInput
            label="Número de teléfono (opcional)"
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+34 600 000 000"
            autoComplete="tel"
          />

          <div>
            <label className="block text-sm font-medium text-emerald-800" htmlFor="dateOfBirth">
              Fecha de nacimiento
            </label>
            <input
              id="dateOfBirth"
              name="dateOfBirth"
              type="date"
              value={dateOfBirth}
              onChange={(e) => setDateOfBirth(e.target.value)}
              required
              className="mt-1 w-full rounded-xl border border-emerald-200 bg-white/90 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-emerald-800" htmlFor="country">
              País o ubicación
            </label>
            <select
              id="country"
              name="country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              required
              className="mt-1 w-full rounded-xl border border-emerald-200 bg-white/90 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
            >
              <option value="" disabled>Selecciona tu país</option>
              {countries.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-emerald-800" htmlFor="gender">
              Género (opcional)
            </label>
            <select
              id="gender"
              name="gender"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="mt-1 w-full rounded-xl border border-emerald-200 bg-white/90 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
            >
              {genders.map((g) => (
                <option key={g.value} value={g.value}>{g.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-emerald-800" htmlFor="photo">
              Foto de perfil (opcional)
            </label>
            <input
              id="photo"
              name="photo"
              type="file"
              accept="image/*"
              onChange={(e) => setPhotoFile(e.target.files?.[0] ?? null)}
              className="mt-1 w-full rounded-xl border border-emerald-200 bg-white/90 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
            />
            {photoFile && (
              <p className="mt-1 text-xs text-emerald-700">Seleccionado: {photoFile.name}</p>
            )}
          </div>

          <div className="flex items-start gap-3">
            <input
              id="terms"
              name="terms"
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-emerald-300 text-emerald-600 focus:ring-emerald-500"
            />
            <label htmlFor="terms" className="text-sm text-emerald-800">
              Acepto los <a className="text-emerald-700 hover:underline" href="#" onClick={(e) => e.preventDefault()}>Términos y Condiciones</a>
            </label>
          </div>

          <Button type="submit" disabled={loading}>
            {loading ? 'Creando cuenta...' : 'Registrarse'}
          </Button>
        </form>

        <p className="mt-4 text-xs text-gray-500">
          Verificación por correo electrónico: te enviaremos un enlace para confirmar tu dirección.
        </p>
      </AuthCard>
    </AuthLayout>
  )
}