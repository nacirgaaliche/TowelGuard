import QRCode from 'qrcode'

/**
 * Génère une image QR code en base64 (data URL) à partir d'un texte.
 */
export async function generateQrCode(text) {
  try {
    return await QRCode.toDataURL(text, {
      width: 200,
      margin: 1,
      color: {
        dark: '#2b2620',
        light: '#faf5ea',
      },
    })
  } catch {
    return null
  }
}
