import { useEffect, useState } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import Badge from '../components/ui/Badge'
import Spinner from '../components/ui/Spinner'
import EmptyState from '../components/ui/EmptyState'
import api from '../api/axios'
import { useToast } from '../context/ToastContext'

export default function ServiettesDistribuees() {
  const [serviettes, setServiettes] = useState([])
  const [loading, setLoading] = useState(true)
  const toast = useToast()

  useEffect(() => {
    api.get('/rapports/serviettes-distribuees')
      .then((res) => setServiettes(res.data.data))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <DashboardLayout title="Serviettes distribuées" subtitle="Serviettes actuellement remises aux clients.">
      {loading && <Spinner />}
      {!loading && serviettes.length === 0 && <EmptyState title="Aucune serviette distribuée actuellement" />}
      {!loading && serviettes.length > 0 && (
        <div className="grid md:grid-cols-3 gap-4">
          {serviettes.map((s) => (
            <div key={s.id} className="card p-5">
              <div className="flex justify-between items-start mb-3">
                <span className="font-display text-lg text-forest-700">{s.numero}</span>
                <Badge statut={s.etat} label={s.etat_label} />
              </div>
              {s.cautions?.[0]?.client && (
                <p className="text-xs text-ink/50">
                  {s.cautions[0].client.nom} — Ch. {s.cautions[0].client.chambre}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  )
}
