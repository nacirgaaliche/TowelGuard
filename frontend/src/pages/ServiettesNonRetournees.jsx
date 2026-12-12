import { useEffect, useState } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import Spinner from '../components/ui/Spinner'
import EmptyState from '../components/ui/EmptyState'
import api from '../api/axios'
import { useToast } from '../context/ToastContext'

export default function ServiettesNonRetournees() {
  const [cautions, setCautions] = useState([])
  const [loading, setLoading] = useState(true)
  const toast = useToast()

  useEffect(() => {
    api.get('/rapports/serviettes-non-retournees')
      .then((res) => setCautions(res.data.data))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <DashboardLayout title="Serviettes non retournées" subtitle="Cautions actives depuis plus de 24h — à relancer.">
      <div className="card overflow-hidden">
        {loading && <Spinner />}
        {!loading && cautions.length === 0 && <EmptyState title="Aucun retard" hint="Tout est en ordre." />}
        {!loading && cautions.length > 0 && (
          <table className="w-full text-sm">
            <thead className="bg-forest-700 text-sand-100/90 text-xs uppercase tracking-wide">
              <tr>
                <th className="text-left px-5 py-3">Client</th>
                <th className="text-left px-5 py-3">Chambre</th>
                <th className="text-left px-5 py-3">Serviette</th>
                <th className="text-left px-5 py-3">Depuis le</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-forest-600/10">
              {cautions.map((c) => (
                <tr key={c.id} className="hover:bg-red-50/40">
                  <td className="px-5 py-3">{c.client.nom}</td>
                  <td className="px-5 py-3">{c.client.chambre}</td>
                  <td className="px-5 py-3">{c.serviette.numero}</td>
                  <td className="px-5 py-3 text-red-600">{c.created_at}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </DashboardLayout>
  )
}
