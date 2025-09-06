import { useState } from 'react'

// Mantener comentarios técnicos en español en estilo infinitivo para consistencia del código.
export default function ResponsiveSidebarLayout({ title, tabs = [], active, onTabChange, onLogout, children, institutionName = 'Mi Institución', logoSrc = '' }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Mostrar header con alto contraste y controles mínimos; mantener marca y logo visibles */}
      <header className="bg-emerald-600 text-white sticky top-0 z-50" role="banner">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg bg-emerald-700/40 hover:bg-emerald-700/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              aria-label="Abrir menú"
              onClick={() => setOpen((v) => !v)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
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

      {/* Mantener contenedor de página con altura relativa al viewport para evitar saltos visuales */}
      <div className="flex-1 overflow-hidden">
        <div className="mx-auto max-w-7xl h-full md:h-[calc(100vh-56px)] md:px-4 md:py-6">
          <div className="h-full grid grid-cols-1 md:grid-cols-[16rem_1fr] md:gap-6">
            {/* Mantener sidebar con altura constante; habilitar scroll interno en contenido */}
            <aside className={`md:static md:block md:w-64 md:shrink-0 rounded-none md:rounded-xl shadow-sm md:shadow-sm border-emerald-100 md:border
              ${open ? 'fixed top-0 left-0 bottom-0 w-72 z-50 translate-x-0' : 'fixed -translate-x-full'}
              transition-transform duration-200 ease-out md:translate-x-0 md:w-64`}>
              <div className="h-full bg-white flex flex-col">
                {/* Mostrar encabezado de sidebar con botón de cierre sólo en móvil */}
                <div className="h-14 md:h-16 px-4 flex items-center justify-between md:justify-start border-b border-emerald-100">
                  <div className="font-semibold text-emerald-900">{title}</div>
                  <button className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-lg border border-emerald-200 text-emerald-700 hover:bg-emerald-50" onClick={() => setOpen(false)} aria-label="Cerrar menú">✕</button>
                </div>

                {/* Habilitar scroll en contenido navegable; mantener altura estable */}
                <nav className="flex-1 overflow-y-auto p-4 space-y-3">
                  {tabs.map((t) => (
                    <button
                      key={t.key}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${active === t.key ? 'bg-emerald-600 text-white' : 'text-emerald-700 hover:bg-emerald-50 border border-emerald-200'}`}
                      onClick={() => { onTabChange?.(t.key); setOpen(false) }}
                      aria-current={active === t.key ? 'page' : undefined}
                    >
                      {t.label}
                    </button>
                  ))}
                  <button className="w-full px-3 py-2 rounded-lg text-sm font-medium text-emerald-700 hover:bg-emerald-50 border border-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500" onClick={onLogout}>Cerrar sesión</button>
                </nav>
              </div>
            </aside>

            {/* Overlay para móvil */}
            {open && <div className="fixed inset-0 bg-black/30 z-40 md:hidden" onClick={() => setOpen(false)} />}

            {/* Main: scroll propio */}
            <main className="h-full overflow-y-auto p-4 md:p-0" role="main">
              <h1 className="hidden md:block text-xl font-semibold text-emerald-900 mb-4">{title}</h1>
              <div className="space-y-6">
                {children}
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  )
}