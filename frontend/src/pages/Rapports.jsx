import { useEffect, useState } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Spinner from '../components/ui/Spinner'
import EmptyState from '../components/ui/EmptyState'
import LineChartCautions from '../components/ui/LineChartCautions'
import PieChartStatuts from '../components/ui/PieChartStatuts'
import api from '../api/axios'
import { useToast } from '../context/ToastContext'
import { genererRapportPdf } from '../utils/pdf'

export default function Rapports() {
  const [stats, setStats] = useState(null)
  const [historique, setHistorique] = useState([])
  const [evolution, setEvolution] = useState([])
  const [repartition, setRepartition] = useState([])
  const [loading, setLoading] = useState(true)
  const toast = useToast()

  useEffect(() => {
    Promise.all([
      api.get('/rapports/total-cautions'),
      api.get('/rapports/historique'),
      api.get('/rapports/evolution'),
      api.get('/rapports/repartition'),
    ])
      .then(([statsRes, histRes, evoRes, repRes]) => {
        setStats(statsRes.data?.data ?? null)

        const payload = histRes.data?.data
        setHistorique(Array.isArray(payload) ? payload : (payload?.data ?? []))

        setEvolution(evoRes.data?.data ?? [])
        setRepartition(repRes.data?.data ?? [])
      })
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false))
  }, [])

  function handleExportPdf() {
    if (!stats) return
    genererRapportPdf(stats, historique)
    toast.success('Rapport PDF téléchargé.')
  }

  return (
    <DashboardLayout title="Rapports" subtitle="Vue d'ensemble financière et historique des opérations.">
      {loading && <Spinner />}

      {!loading && stats && (
        <>
          <div className="flex justify-end mb-4">
            <Button variant="secondary" onClick={handleExportPdf}>Exporter en PDF</Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-8">
            <Card eyebrow="Encaissé" title="Total cautions" value={`${stats.total_encaisse} DT`} />
            <Card eyebrow="Remboursé" title="Cautions rendues" value={`${stats.total_rembourse} DT`} />
            <Card eyebrow="Confisqué" title="Serviettes perdues" value={`${stats.total_confisque} DT`} />
            <Card eyebrow="Actives" title="Cautions en cours" value={stats.cautions_actives} />
          </div>

          <div className="grid md:grid-cols-2 gap-5 mb-8">
            <LineChartCautions data={evolution} />
            <PieChartStatuts data={repartition} />
          </div>
        </>
      )}

      {!loading && (
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-forest-600/10">
            <span className="eyebrow">Historique des opérations</span>
          </div>
          {historique.length === 0 && <EmptyState title="Aucune opération enregistrée" />}
          {historique.length > 0 && (
            <table className="w-full text-sm">
              <thead className="bg-forest-700 text-sand-100/90 text-xs uppercase tracking-wide">
                <tr>
                  <th className="text-left px-5 py-3">Date</th>
                  <th className="text-left px-5 py-3">Employé</th>
                  <th className="text-left px-5 py-3">Type</th>
                  <th className="text-left px-5 py-3">Client</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-forest-600/10">
                {historique.map((op) => (
                  <tr key={op.id} className="hover:bg-forest-50/60">
                    <td className="px-5 py-3">{op.date}</td>
                    <td className="px-5 py-3">{op.employe?.nom}</td>
                    <td className="px-5 py-3">{op.type_label}</td>
                    <td className="px-5 py-3">{op.caution?.client?.nom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </DashboardLayout>
  )
}
