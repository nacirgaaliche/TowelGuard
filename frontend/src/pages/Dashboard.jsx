import { useEffect, useState } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import Card from '../components/ui/Card'
import Spinner from '../components/ui/Spinner'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

export default function Dashboard() {
  const { user } = useAuth()
  const toast = useToast()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(user?.role === 'directeur')

  useEffect(() => {
    if (user?.role !== 'directeur') return
    api.get('/rapports/total-cautions')
      .then((res) => setStats(res.data.data))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false))
  }, [user])

  return (
    <DashboardLayout title={`Bonjour, ${user?.nom?.split(' ')[0] ?? ''}`} subtitle="Voici un aperçu de l'activité du jour.">
      {user?.role === 'directeur' && loading && <Spinner />}

      {user?.role === 'directeur' && stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          <Card eyebrow="Total" title="Cautions encaissées" value={`${stats.total_encaisse} DT`} />
          <Card eyebrow="Remboursé" title="Cautions rendues" value={`${stats.total_rembourse} DT`} />
          <Card eyebrow="Confisqué" title="Serviettes non rendues" value={`${stats.total_confisque} DT`} />
          <Card eyebrow="En cours" title="Cautions actives" value={stats.cautions_actives} />
        </div>
      )}

      {user?.role !== 'directeur' && (
        <div className="card p-8 text-center">
          <p className="text-ink/60 text-sm">
            Utilisez le menu à gauche pour remettre une serviette, enregistrer un retour,
            ou consulter les cautions.
          </p>
        </div>
      )}
    </DashboardLayout>
  )
}
