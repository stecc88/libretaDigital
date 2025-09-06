export default function AuthCard({ title, children, footer }) {
  return (
    <div className="min-h-[calc(100vh-0px)] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-sm shadow-xl rounded-2xl p-8 border border-emerald-100">
        <h1 className="text-3xl font-bold text-emerald-800 mb-6 text-center tracking-tight">{title}</h1>
        {children}
        {footer && <div className="mt-6 text-center text-sm text-emerald-700">{footer}</div>}
      </div>
    </div>
  )
}