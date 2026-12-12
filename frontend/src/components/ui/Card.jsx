export default function Card({ title, eyebrow, value, hint }) {
  return (
    <div className="card p-6 flex flex-col gap-2">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <span className="text-3xl font-display font-normal text-forest-700">{value}</span>
      <span className="text-sm text-ink/60">{title}</span>
      {hint && <span className="text-xs text-ink/40">{hint}</span>}
    </div>
  )
}
