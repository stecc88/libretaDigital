export default function Avatar({ src, name = '', alt = 'Avatar', size = 64 }) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join('') || 'U'

  const dimension = `${size}px`

  return (
    <div
      className="inline-flex items-center justify-center rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200 overflow-hidden"
      style={{ width: dimension, height: dimension }}
      aria-label={alt}
    >
      {src ? (
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      ) : (
        <span className="font-semibold" style={{ fontSize: Math.max(12, size / 3) }}>
          {initials}
        </span>
      )}
    </div>
  )
}