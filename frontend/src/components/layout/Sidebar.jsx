import React from 'react'

// Fijar altura y habilitar scroll interno para mantener consistencia visual y accesibilidad.
export default function Sidebar({
  title = 'Menú',
  tabs = [],
  active,
  onTabChange,
  onLogout,
  mobileOpen = false,
  onClose,
}) {
  const content = (
    <div className="h-full w-72 md:w-64 bg-white border-r md:border border-emerald-100 shadow-sm flex flex-col">
      {/* Encabezado del sidebar (altura fija) */}
      <div className="h-14 md:h-16 px-4 flex items-center justify-between md:justify-start border-b border-emerald-100">
        <div className="font-semibold text-emerald-900">{title}</div>
        <button
          type="button"
          onClick={onClose}
          className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-lg border border-emerald-200 text-emerald-700 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          aria-label="Cerrar menú"
        >
          ✕
        </button>
      </div>

      {/* Navegación con scroll interno. La altura del sidebar NO cambia. */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-3" role="navigation" aria-label="Menú principal">
        {tabs.map((t) => {
          const isActive = active === t.key
          return (
            <button
              key={t.key}
              onClick={() => { onTabChange?.(t.key); onClose?.() }}
              aria-current={isActive ? 'page' : undefined}
              className={
                `w-full text-left px-3 py-2 rounded-lg text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ` +
                (isActive
                  ? 'bg-emerald-600 text-white'
                  : 'text-emerald-700 hover:bg-emerald-50 border border-emerald-200')
              }
            >
              {t.label}
            </button>
          )
        })}
      </nav>

      <div className="p-4 border-t border-emerald-100">
        <button
          onClick={onLogout}
          className="w-full px-3 py-2 rounded-lg text-sm font-medium text-emerald-700 hover:bg-emerald-50 border border-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          Cerrar sesión
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop */}
      <aside className="hidden md:block h-full">{content}</aside>

      {/* Mobile Drawer */}
      <div className={`md:hidden fixed inset-0 z-50 ${mobileOpen ? '' : 'pointer-events-none'}`} aria-hidden={!mobileOpen}>
        <div
          className={`absolute inset-0 bg-black/40 transition-opacity ${mobileOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={onClose}
        />
        <div className={`absolute left-0 top-0 h-full transform transition-transform ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          {content}
        </div>
      </div>
    </>
  )
}