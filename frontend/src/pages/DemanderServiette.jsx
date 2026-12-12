import { useState } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import api from '../api/axios'
import { useToast } from '../context/ToastContext'
import { generateQrCode } from '../utils/qrcode'
import { genererRecuPdf } from '../utils/pdf'

export default function DemanderServiette() {
  const [form, setForm] = useState({ nom: '', chambre: '', serviette_numero: '', montant: '20' })
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const [qrDataUrl, setQrDataUrl] = useState(null)
  const [loading, setLoading] = useState(false)
  const toast = useToast()

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setErrors({})
    setLoading(true)
    setResult(null)
    setQrDataUrl(null)
    try {
      const res = await api.post('/cautions/remettre', form)
      const caution = res.data.data
      setResult(caution)
      toast.success(res.data.message)
      setForm({ nom: '', chambre: '', serviette_numero: '', montant: '20' })

      const qrContenu = `TOWELGUARD|caution:${caution.id}|serviette:${caution.serviette.numero}|client:${caution.client.nom}`
      const qr = await generateQrCode(qrContenu)
      setQrDataUrl(qr)
    } catch (err) {
      if (err.status === 422 && err.errors) {
        setErrors(Object.fromEntries(Object.entries(err.errors).map(([k, v]) => [k, v[0]])))
      } else {
        toast.error(err.message)
      }
    } finally {
      setLoading(false)
    }
  }

  function handleDownloadPdf() {
    genererRecuPdf(result, qrDataUrl)
    toast.success('Reçu PDF téléchargé.')
  }

  return (
    <DashboardLayout title="Remettre une serviette" subtitle="Enregistrer la caution du client et remettre la serviette.">
      <div className="grid md:grid-cols-2 gap-8">
        <form onSubmit={handleSubmit} className="card p-8 space-y-4" noValidate>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Nom du client" value={form.nom} onChange={(e) => update('nom', e.target.value)} placeholder="Ex. Yassine Ben Ali" error={errors.nom} />
            <Input label="N° Chambre" value={form.chambre} onChange={(e) => update('chambre', e.target.value)} placeholder="Ex. 214" error={errors.chambre} />
          </div>
          <Input label="Code / numéro de la serviette" value={form.serviette_numero} onChange={(e) => update('serviette_numero', e.target.value)} placeholder="Ex. SRV-0245" error={errors.serviette_numero} />
          <Input type="number" min="0" step="0.5" label="Montant de la caution (DT)" value={form.montant} onChange={(e) => update('montant', e.target.value)} error={errors.montant} />

          <Button type="submit" loading={loading} className="w-full">
            {loading ? 'Enregistrement…' : 'Enregistrer la caution et remettre'}
          </Button>
        </form>

        <div className="card p-8">
          <span className="eyebrow">Reçu</span>
          {!result && <p className="text-ink/40 text-sm mt-3">Le reçu apparaîtra ici après validation.</p>}
          {result && (
            <div className="mt-4 space-y-4 font-body text-sm animate-fade-in-up">
              <h3 className="font-display text-xl font-normal text-forest-700">Reçu de caution</h3>

              <div className="flex gap-6 items-start">
                <div className="flex-1 border-t border-dashed border-forest-600/20 pt-3 space-y-2">
                  <p><span className="text-ink/50">Client :</span> {result.client.nom}</p>
                  <p><span className="text-ink/50">Chambre :</span> {result.client.chambre}</p>
                  <p><span className="text-ink/50">Serviette :</span> {result.serviette.numero}</p>
                  <p><span className="text-ink/50">Montant :</span> {result.montant} DT</p>
                  <p><span className="text-ink/50">Référence :</span> #{result.id}</p>
                </div>

                {qrDataUrl && (
                  <div className="shrink-0 text-center">
                    <img src={qrDataUrl} alt="QR code caution" className="w-24 h-24 rounded-sm border border-forest-600/10" />
                    <p className="text-[10px] text-ink/40 mt-1 uppercase tracking-wide">Scan de vérification</p>
                  </div>
                )}
              </div>

              <div className="flex gap-2 pt-2">
                <Button variant="secondary" onClick={handleDownloadPdf}>Télécharger le PDF</Button>
                <Button variant="secondary" onClick={() => window.print()}>Imprimer</Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
