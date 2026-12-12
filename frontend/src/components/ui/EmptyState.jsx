export default function EmptyState({ title = 'Aucun élément', hint }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center gap-1">
      <span className="text-3xl text-gold-500 mb-2">◇</span>
      <p className="text-ink/60 text-sm font-medium">{title}</p>
      {hint && <p className="text-ink/40 text-xs">{hint}</p>}
    </div>
  )
}
