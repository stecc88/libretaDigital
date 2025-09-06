import React, { useState } from 'react'
import Header from './Header'
import Sidebar from './Sidebar'


// Fijo la altura del área de página para que el sidebar no cambie de tamaño con el contenido.
// Aplico h-[calc(100vh-56px)] en desktop porque el header mide 56px (h-14).
// Uso flex-1 + overflow-hidden en el contenedor para adaptar correctamente en móvil.
// Mantengo el main con scroll propio para no afectar la altura del sidebar.
export default function AppLayout({
  institutionName = 'Mi Institución',
  logoSrc = '',
  sidebarTitle = 'Menú',
  tabs = [],
  active,
  onTabChange,
  onLogout,
  title,
  children,
}) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header institutionName={institutionName} logoSrc={logoSrc} onMenuClick={() => setMobileOpen(true)} />

      {/* Contenedor que ocupa la altura restante: en desktop fijamos altura concreta, en móvil usamos flex-1 */}
      <div className="flex-1 overflow-hidden">
        <div className="mx-auto max-w-7xl h-full md:h-[calc(100vh-56px)] md:px-4 md:py-6">
          <div className="h-full grid grid-cols-1 md:grid-cols-[16rem_1fr] md:gap-6">
            {/* Sidebar: altura constante */}
            <Sidebar
              title={sidebarTitle}
              tabs={tabs}
              active={active}
              onTabChange={onTabChange}
              onLogout={onLogout}
              mobileOpen={mobileOpen}
              onClose={() => setMobileOpen(false)}
            />

            {/* Main: scroll propio, no afecta altura del sidebar */}
            <main className="h-full overflow-y-auto p-4 md:p-0" role="main">
              {title && (
                <h1 className="hidden md:block text-xl font-semibold text-emerald-900 mb-4">{title}</h1>
              )}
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