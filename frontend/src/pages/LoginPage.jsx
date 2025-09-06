import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import TextInput from '../components/TextInput'
import Button from '../components/Button'
import GoogleButton from '../components/GoogleButton'
import AuthCard from '../components/AuthCard'
import { loginWithEmail, loginWithGoogle } from '../services/authService'
import { useToast } from '../components/ToastProvider'
import AuthLayout from '../components/layout/AuthLayout'

// Documentar flujo de autenticación con comentarios técnicos en infinitivo
export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const toast = useToast()

  // Manejar envío de formulario y mostrar feedback de autenticación
  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await loginWithEmail({ email, password })
      toast.add({ type: 'success', message: 'Inicio de sesión correcto' })
      navigate('/dashboard')
    } catch (err) {
      console.error(err)
      toast.add({ type: 'error', message: 'Error al iniciar sesión' })
    } finally {
      setLoading(false)
    }
  }

  // Simular inicio de sesión con Google (placeholder)
  const handleGoogle = () => {
    const res = loginWithGoogle()
    if (res?.ok) {
      toast.add({ type: 'info', message: 'Google OAuth demo' })
    }
  }

  // Reutilizar AuthLayout para mantener consistencia visual y accesibilidad
  return (
    <AuthLayout institutionName="Universidad Ejemplo" logoSrc="/logo.png">
      <AuthCard
        title="Iniciar sesión"
        footer={
          <p>
            ¿No tienes cuenta?{' '}
            <Link to="/register" className="text-emerald-700 hover:text-emerald-800 hover:underline underline-offset-2">Regístrate</Link>
          </p>
        }
      >
        <form onSubmit={handleSubmit} className="space-y-4">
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
            autoComplete="current-password"
          />

          <Button type="submit" disabled={loading}>
            {loading ? 'Ingresando...' : 'Iniciar sesión'}
          </Button>
        </form>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px bg-gray-200 flex-1" />
          <span className="text-xs text-gray-500">o</span>
          <div className="h-px bg-gray-200 flex-1" />
        </div>

        <GoogleButton onClick={handleGoogle} />

        <div className="mt-4 text-center space-y-1 px-2">
          <div>
            <Link to="/dashboard" className="inline-block text-emerald-700 hover:text-emerald-800 hover:underline underline-offset-2 break-words">
              Entrar como estudiante (demo)
            </Link>
          </div>
          <div>
            <Link to="/teacher" className="inline-block text-emerald-700 hover:text-emerald-800 hover:underline underline-offset-2 break-words">
              Entrar como docente (demo)
            </Link>
          </div>
          <div>
            <Link to="/admin" className="inline-block text-emerald-700 hover:text-emerald-800 hover:underline underline-offset-2 break-words">
              Entrar como admin (demo)
            </Link>
          </div>
        </div>
      </AuthCard>
    </AuthLayout>
  )
}