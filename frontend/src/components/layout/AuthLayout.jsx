import React from 'react'
import Header from './Header'

// Reutilizo el Header verde para mantener consistencia visual y accesibilidad.
// Centro el contenido en una tarjeta responsiva.
// Mantengo altura mínima para evitar saltos visuales en pantallas pequeñas.
export default function AuthLayout({ children, institutionName = 'Mi Institución', logoSrc = '' }) {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-green-50 via-emerald-100 to-lime-100">
      <Header institutionName={institutionName} logoSrc={logoSrc} />
      <div className="flex-1">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {children}
        </div>
      </div>
    </div>
  )
}