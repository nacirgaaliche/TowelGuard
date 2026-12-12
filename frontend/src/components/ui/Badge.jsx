const MAP = {
  encaissee: { label: 'Encaissée', cls: 'bg-gold-500/15 text-gold-600 border-gold-500/30' },
  remboursee: { label: 'Remboursée', cls: 'bg-forest-500/15 text-forest-700 border-forest-500/30' },
  confisquee: { label: 'Confisquée', cls: 'bg-red-500/10 text-red-700 border-red-500/30' },
  disponible: { label: 'Disponible', cls: 'bg-forest-500/15 text-forest-700 border-forest-500/30' },
  distribuee: { label: 'Distribuée', cls: 'bg-gold-500/15 text-gold-600 border-gold-500/30' },
  rendue: { label: 'Rendue', cls: 'bg-forest-500/15 text-forest-700 border-forest-500/30' },
  perdue: { label: 'Perdue', cls: 'bg-red-500/10 text-red-700 border-red-500/30' },
}

export default function Badge({ statut, label }) {
  const s = MAP[statut] ?? { label: label || statut, cls: 'bg-ink/10 text-ink' }
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs border font-medium ${s.cls}`}>
      {label || s.label}
    </span>
  )
}
