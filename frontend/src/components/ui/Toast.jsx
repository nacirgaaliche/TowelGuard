const STYLES = {
  success: 'bg-forest-700 border-forest-500 text-sand-100',
  error: 'bg-red-700 border-red-500 text-sand-100',
  info: 'bg-ink border-gold-500 text-sand-100',
}

export default function Toast({ toasts, remove }) {
  return (
    <div className="fixed top-5 right-5 z-50 space-y-2 w-80">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`border-l-4 rounded-sm shadow-soft px-4 py-3 text-sm flex items-start justify-between gap-3 animate-[fadeIn_0.2s_ease-out] ${STYLES[t.type] || STYLES.info}`}
        >
          <span>{t.message}</span>
          <button onClick={() => remove(t.id)} className="opacity-60 hover:opacity-100 leading-none text-lg">
            ×
          </button>
        </div>
      ))}
    </div>
  )
}
