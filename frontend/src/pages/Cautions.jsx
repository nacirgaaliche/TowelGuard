import { useEffect, useState } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import Badge from '../components/ui/Badge'
import Spinner from '../components/ui/Spinner'
import EmptyState from '../components/ui/EmptyState'
import api from '../api/axios'
import { useToast } from '../context/ToastContext'
import { Search, X } from 'lucide-react'

export default function Cautions() {
  const [cautions, setCautions] = useState([])
  const [filter, setFilter] = useState('')
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const toast = useToast()

  // Debounce : attend 400 ms après la dernière frappe avant de lancer la recherche
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 400)
    return () => clearTimeout(timer)
  }, [search])

  useEffect(() => {
    setLoading(true)
    const params = {}
    if (filter) params.statut = filter
    if (debouncedSearch) params.q = debouncedSearch

    api.get('/cautions', { params })
      .then((res) => {
        const payload = res.data?.data
        const list = Array.isArray(payload) ? payload : (payload?.data ?? [])
        setCautions(list)
      })
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false))
  }, [filter, debouncedSearch])

  return (
    <DashboardLayout title="Cautions" subtitle="Toutes les cautions enregistrées par l'hôtel.">
      <div className="flex flex-col sm:flex-row gap-3 mb-5 sm:items-center sm:justify-between">
        <div className="flex gap-2 flex-wrap">
          {[
            { v: '', l: 'Toutes' },
            { v: 'encaissee', l: 'Encaissées' },
            { v: 'remboursee', l: 'Remboursées' },
            { v: 'confisquee', l: 'Confisquées' },
          ].map((f) => (
            <button
              key={f.v}
              onClick={() => setFilter(f.v)}
              className={`px-4 py-1.5 rounded-full text-xs tracking-wide border transition ${
                filter === f.v ? 'bg-forest-600 text-sand-100 border-forest-600' : 'border-forest-600/20 text-forest-700 hover:bg-forest-50'
              }`}
            >
              {f.l}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/30" strokeWidth={1.75} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher client, chambre, serviette…"
            className="input-field pl-9 pr-8"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink/30 hover:text-ink/60">
              <X size={14} strokeWidth={1.75} />
            </button>
          )}
        </div>
      </div>

      <div className="card overflow-hidden">
        {loading && <Spinner />}
        {!loading && cautions.length === 0 && (
          <EmptyState
            title="Aucune caution trouvée"
            hint={debouncedSearch ? `Aucun résultat pour "${debouncedSearch}"` : undefined}
          />
        )}
        {!loading && cautions.length > 0 && (
          <table className="w-full text-sm">
            <thead className="bg-forest-700 text-sand-100/90 text-xs uppercase tracking-wide">
              <tr>
                <th className="text-left px-5 py-3">Client</th>
                <th className="text-left px-5 py-3">Chambre</th>
                <th className="text-left px-5 py-3">Serviette</th>
                <th className="text-left px-5 py-3">Montant</th>
                <th className="text-left px-5 py-3">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-forest-600/10">
              {cautions.map((c) => (
                <tr key={c.id} className="hover:bg-forest-50/60">
                  <td className="px-5 py-3">{c.client.nom}</td>
                  <td className="px-5 py-3">{c.client.chambre}</td>
                  <td className="px-5 py-3">{c.serviette.numero}</td>
                  <td className="px-5 py-3">{c.montant} DT</td>
                  <td className="px-5 py-3"><Badge statut={c.statut} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </DashboardLayout>
  )
}
