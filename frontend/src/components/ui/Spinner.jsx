export default function Spinner({ label = 'Chargement…' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4">
      <div className="relative w-12 h-12">
        <span className="absolute inset-0 rounded-full border border-gold-500/20" />
        <span className="absolute inset-0 rounded-full border-t border-gold-500 animate-spin" style={{ animationDuration: '1.1s' }} />
        <span className="absolute inset-2 rounded-full border-t border-forest-600/60 animate-spin" style={{ animationDuration: '1.6s', animationDirection: 'reverse' }} />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse" />
        </span>
      </div>
      <span className="text-xs uppercase tracking-[0.15em] text-ink/40">{label}</span>
    </div>
  )
}
