import React from 'react'

// Mantengo un header sticky con contraste accesible y controles mínimos.
export default function Header({ institutionName = 'Mi Institución', logoSrc = '', onMenuClick = null }) {
  return (
    <header className="bg-emerald-600 text-white sticky top-0 z-50" role="banner">
      <div className="max-w-7xl mx-auto h-14 px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Muestro botón hamburguesa sólo en móvil y sólo si se provee onMenuClick */}
          {onMenuClick && (
            <button
              type="button"
              onClick={onMenuClick}
              aria-label="Abrir menú"
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg bg-emerald-700/40 hover:bg-emerald-700/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          )}

          <span className="text-base md:text-lg font-semibold truncate">{institutionName}</span>
        </div>

        <div className="shrink-0">
          {logoSrc ? (
            <img src={logoSrc} alt={`${institutionName} logo`} className="h-8 w-auto object-contain" />
          ) : (
            <div className="h-8 w-8 rounded bg-white/20 flex items-center justify-center font-bold">L</div>
          )}
        </div>
      </div>
    </header>
  )
}