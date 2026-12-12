import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

/** Génère le PDF du reçu de caution (avec QR code). */
export function genererRecuPdf(caution, qrDataUrl) {
  const doc = new jsPDF({ unit: 'mm', format: 'a5' })

  doc.setFillColor(43, 38, 32) // charbon
  doc.rect(0, 0, 148, 30, 'F')
  doc.setTextColor(250, 245, 234) // beige
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(18)
  doc.text('TowelGuard', 12, 15)
  doc.setFontSize(9)
  doc.setFont('helvetica', 'normal')
  doc.text('Reçu de caution — Gestion des serviettes', 12, 22)

  doc.setTextColor(33, 29, 24)
  doc.setFontSize(11)
  let y = 42
  const line = (label, value) => {
    doc.setFont('helvetica', 'bold')
    doc.text(label, 12, y)
    doc.setFont('helvetica', 'normal')
    doc.text(String(value), 55, y)
    y += 8
  }

  line('Référence :', `#${caution.id}`)
  line('Client :', caution.client.nom)
  line('Chambre :', caution.client.chambre)
  line('Serviette :', caution.serviette.numero)
  line('Montant :', `${caution.montant} DT`)
  line('Statut :', caution.statut_label ?? caution.statut)

  if (qrDataUrl) {
    doc.addImage(qrDataUrl, 'PNG', 100, 42, 36, 36)
    doc.setFontSize(7)
    doc.setTextColor(120, 110, 95)
    doc.text('Scanner pour vérifier', 100, 82)
  }

  doc.setDrawColor(200, 190, 170)
  doc.line(12, 92, 136, 92)
  doc.setFontSize(8)
  doc.setTextColor(140, 130, 115)
  doc.text("Merci de conserver ce reçu jusqu'au retour de la serviette.", 12, 98)

  doc.save(`recu-caution-${caution.id}.pdf`)
}

/** Génère le PDF du rapport (statistiques + historique). */
export function genererRapportPdf(stats, historique) {
  const doc = new jsPDF()

  doc.setFillColor(43, 38, 32)
  doc.rect(0, 0, 210, 25, 'F')
  doc.setTextColor(250, 245, 234)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(16)
  doc.text('TowelGuard — Rapport', 14, 16)

  doc.setTextColor(33, 29, 24)
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  doc.text(`Généré le ${new Date().toLocaleDateString('fr-FR')}`, 14, 33)

  autoTable(doc, {
    startY: 40,
    head: [['Indicateur', 'Valeur']],
    body: [
      ['Total encaissé', `${stats.total_encaisse} DT`],
      ['Total remboursé', `${stats.total_rembourse} DT`],
      ['Total confisqué', `${stats.total_confisque} DT`],
      ['Cautions actives', stats.cautions_actives],
    ],
    headStyles: { fillColor: [43, 38, 32], textColor: [250, 245, 234] },
    styles: { fontSize: 9 },
  })

  autoTable(doc, {
    startY: doc.lastAutoTable.finalY + 10,
    head: [['Date', 'Employé', 'Type', 'Client']],
    body: historique.map((op) => [
      op.date,
      op.employe?.nom ?? '-',
      op.type_label,
      op.caution?.client?.nom ?? '-',
    ]),
    headStyles: { fillColor: [184, 147, 90], textColor: [255, 255, 255] },
    styles: { fontSize: 8 },
  })

  doc.save(`rapport-towelguard-${Date.now()}.pdf`)
}
