export default function Button({ children, type = 'button', onClick, variant = 'primary', disabled = false, className = '' }) {
  const base = 'w-full py-3 rounded-xl transition font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed shadow-sm'
  const variants = {
    primary: 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500',
    outline: 'border border-green-300 bg-white hover:bg-green-50 text-green-800 focus:ring-green-300',
    ghost: 'text-green-700 hover:underline focus:ring-green-300',
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </button>
  )
}