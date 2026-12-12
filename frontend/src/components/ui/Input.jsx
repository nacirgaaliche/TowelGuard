export default function Input({ label, error, ...props }) {
  return (
    <div>
      {label && <label className="text-xs uppercase tracking-wide text-ink/50 mb-1 block">{label}</label>}
      <input className={`input-field ${error ? 'input-error' : ''}`} {...props} />
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  )
}
