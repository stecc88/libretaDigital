import { createContext, useCallback, useContext, useMemo, useState, useEffect } from 'react'

const ToastContext = createContext({ add: () => {} })

export function useToast() {
  return useContext(ToastContext)
}

let idSeq = 1

export default function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const remove = useCallback((id) => setToasts((prev) => prev.filter((t) => t.id !== id)), [])

  const add = useCallback((toast) => {
    const id = idSeq++
    const t = { id, type: 'info', message: '', duration: 3000, ...toast }
    setToasts((prev) => [...prev, t])
    if (t.duration) {
      setTimeout(() => remove(id), t.duration)
    }
  }, [remove])

  const value = useMemo(() => ({ add }), [add])

  // Listener global opcional para casos donde no se puede usar el hook
  useEffect(() => {
    const handler = (e) => {
      const detail = e?.detail || {}
      add(detail)
    }
    window.addEventListener('toast', handler)
    return () => window.removeEventListener('toast', handler)
  }, [add])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div aria-live="polite" aria-atomic="true" className="fixed top-4 right-4 z-50 space-y-2">
        {toasts.map((t) => (
          <Toast key={t.id} toast={t} onClose={() => remove(t.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

function Toast({ toast, onClose }) {
  const colors = {
    success: 'bg-emerald-600',
    error: 'bg-rose-600',
    info: 'bg-emerald-800',
    warning: 'bg-amber-600',
  }
  const color = colors[toast.type] || colors.info
  return (
    <div role="status" className={`text-white ${color} shadow-lg rounded-lg px-4 py-3 min-w-[260px]`}> 
      <div className="flex items-start gap-3">
        <div className="flex-1 text-sm">{toast.message}</div>
        <button aria-label="Cerrar notificación" className="text-white/90 hover:text-white text-sm" onClick={onClose}>✕</button>
      </div>
    </div>
  )
}