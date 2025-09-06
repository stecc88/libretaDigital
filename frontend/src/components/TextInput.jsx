export default function TextInput({ label, type = 'text', value, onChange, placeholder, required = false, name, autoComplete }) {
  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-emerald-800" htmlFor={name}>
          {label}
        </label>
      )}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="mt-1 w-full rounded-xl border border-emerald-200 bg-white/90 px-4 py-3 placeholder:text-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
      />
    </div>
  )
}