import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setErrors({})
    setLoading(true)
    try {
      const user = await login(email, password)
      toast.success(`Bienvenue, ${user.nom.split(' ')[0]} !`)
      navigate('/')
    } catch (err) {
      if (err.status === 422 && err.errors) {
        setErrors(
          Object.fromEntries(Object.entries(err.errors).map(([k, v]) => [k, v[0]]))
        )
      } else {
        toast.error(err.message || 'Identifiants incorrects.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-forest-700 flex items-center justify-center px-4 relative overflow-hidden">
      <div className="card bg-sand-100/95 w-full max-w-md p-10 relative">
        <div className="text-center mb-8">
          <span className="eyebrow">Bienvenue</span>
          <h1 className="text-3xl font-display text-forest-700 mt-2">Towel<span className="text-gold-500">Guard</span></h1>
          <p className="text-sm text-ink/50 mt-2">Gestion de la caution des serviettes</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Input
            type="email"
            label="Adresse e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="vous@exemple.tn"
            error={errors.email}
            autoFocus
          />
          <Input
            type="password"
            label="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            error={errors.password}
          />

          <Button type="submit" loading={loading} className="w-full mt-2">
            {loading ? 'Connexion…' : 'Se connecter'}
          </Button>
        </form>

        <div className="mt-8 pt-6 border-t border-forest-600/10">
          <p className="text-[11px] uppercase tracking-[0.15em] text-gold-600 font-medium mb-3">Comptes de démonstration</p>
          <div className="space-y-2 text-xs">
            {[
              { role: 'Réceptionniste', email: 'reception@cautionpro.tn' },
              { role: 'Agent Piscine', email: 'piscine@cautionpro.tn' },
              { role: 'Directeur', email: 'directeur@cautionpro.tn' },
              { role: 'Contrôleur', email: 'controle@cautionpro.tn' },
            ].map((c) => (
              <div key={c.email} className="flex items-center justify-between">
                <span className="text-ink/50">{c.role}</span>
                <span className="text-ink/70 font-medium">{c.email}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-forest-600/10">
            <span className="text-ink/50 text-xs">Mot de passe</span>
            <span className="text-ink/70 font-medium text-xs">password</span>
          </div>
        </div>
      </div>
    </div>
  )
}
