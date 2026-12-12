import { useEffect, useState } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Spinner from '../components/ui/Spinner'
import EmptyState from '../components/ui/EmptyState'
import api from '../api/axios'
import { useToast } from '../context/ToastContext'

export default function RetournerServiette() {
  const [cautions, setCautions] = useState([])
  const [loadingList, setLoadingList] = useState(true)
  const [selected, setSelected] = useState(null)
  const [etat, setEtat] = useState('bon')
  const [loading, setLoading] = useState(false)
  const toast = useToast()

  function load() {
    setLoadingList(true)
    api.get('/cautions', { params: { statut: 'encaissee' } })
      .then((res) => {
        const payload = res.data?.data
        const list = Array.isArray(payload) ? payload : (payload?.data ?? [])
        setCautions(list)
      })
      .catch((err) => toast.error(err.message))
      .finally(() => setLoadingList(false))
  }

  useEffect(() => { load() }, [])

  async function handleRetour(e) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await api.post(`/cautions/${selected.id}/retourner`, { etat_serviette: etat })
      toast.success(res.data.message)
      setSelected(null)
      setEtat('bon')
      load()
    } catch (err) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayout title="Retour de serviette" subtitle="Vérifier l'état de la serviette et statuer sur la caution.">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="card p-6">
          <span className="eyebrow">Cautions en cours</span>

          {loadingList && <Spinner />}
          {!loadingList && cautions.length === 0 && (
            <EmptyState title="Aucune caution active" hint="Toutes les serviettes ont été rendues." />
          )}

          {!loadingList && cautions.length > 0 && (
            <div className="mt-4 divide-y divide-forest-600/10">
              {cautions.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelected(c)}
                  className={`w-full text-left py-3 flex items-center justify-between hover:bg-forest-50 px-2 transition rounded-sm ${selected?.id === c.id ? 'bg-forest-50' : ''}`}
                >
                  <div>
                    <p className="text-sm font-medium text-ink">{c.client.nom} — Ch. {c.client.chambre}</p>
                    <p className="text-xs text-ink/40">Serviette {c.serviette.numero} · {c.montant} DT</p>
                  </div>
                  <Badge statut={c.statut} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="card p-8">
          <span className="eyebrow">Validation du retour</span>
          {!selected && <p className="text-ink/40 text-sm mt-3">Sélectionnez une caution à gauche.</p>}
          {selected && (
            <form onSubmit={handleRetour} className="mt-4 space-y-5">
              <p className="text-sm">
                <span className="text-ink/50">Client :</span> {selected.client.nom} — Chambre {selected.client.chambre}
              </p>

              <div>
                <label className="text-xs uppercase tracking-wide text-ink/50 mb-2 block">État de la serviette restituée</label>
                <div className="space-y-2">
                  {[
                    { v: 'bon', l: 'Bon état — rembourser la caution' },
                    { v: 'abime', l: 'Abîmée — confisquer la caution' },
                    { v: 'perdue', l: 'Non restituée / perdue — confisquer la caution' },
                  ].map((opt) => (
                    <label key={opt.v} className="flex items-center gap-3 text-sm cursor-pointer">
                      <input type="radio" name="etat" value={opt.v} checked={etat === opt.v} onChange={(e) => setEtat(e.target.value)} className="accent-forest-600" />
                      {opt.l}
                    </label>
                  ))}
                </div>
              </div>

              <Button type="submit" loading={loading} className="w-full">
                {loading ? 'Traitement…' : 'Valider le retour'}
              </Button>
            </form>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
