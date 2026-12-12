import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  LayoutGrid,
  ClipboardEdit,
  RotateCcw,
  Wallet,
  ShieldCheck,
  AlertTriangle,
  ScrollText,
  LogOut,
} from 'lucide-react'

const NAV = [
  { to: '/', label: 'Tableau de bord', roles: ['receptionniste', 'agent_piscine', 'directeur', 'controleur'], Icon: LayoutGrid },
  { to: '/remise', label: 'Remettre une serviette', roles: ['receptionniste', 'agent_piscine', 'directeur'], Icon: ClipboardEdit },
  { to: '/retour', label: 'Retour de serviette', roles: ['receptionniste', 'agent_piscine', 'directeur'], Icon: RotateCcw },
  { to: '/cautions', label: 'Cautions', roles: ['receptionniste', 'agent_piscine', 'directeur', 'controleur'], Icon: Wallet },
  { to: '/distribuees', label: 'Serviettes distribuées', roles: ['controleur', 'directeur'], Icon: ShieldCheck },
  { to: '/non-retournees', label: 'Non retournées', roles: ['controleur', 'directeur'], Icon: AlertTriangle },
  { to: '/rapports', label: 'Rapports', roles: ['directeur'], Icon: ScrollText },
]

export default function Sidebar() {
  const { user, logout } = useAuth()
  const items = NAV.filter((i) => i.roles.includes(user?.role))

  return (
    <aside className="w-64 bg-forest-700 text-sand-100 flex flex-col shrink-0 min-h-screen">
      <div className="px-6 py-8 border-b border-sand-100/10">
        <h1 className="font-display font-normal text-2xl tracking-wide">Towel<span className="text-gold-400">Guard</span></h1>
        <p className="text-[11px] uppercase tracking-[0.2em] text-sand-100/50 mt-1">Gestion des serviettes</p>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-1">
        {items.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 rounded-sm text-sm transition-colors ${
                isActive ? 'bg-gold-500/20 text-gold-300' : 'text-sand-100/75 hover:bg-sand-100/5 hover:text-sand-100'
              }`
            }
          >
            <Icon size={16} className="text-gold-400/80 shrink-0" strokeWidth={1.75} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-6 py-5 border-t border-sand-100/10">
        <p className="text-sm text-sand-100/90">{user?.nom}</p>
        <p className="text-xs text-sand-100/40 mb-3">{user?.role_label}</p>
        <button onClick={logout} className="flex items-center gap-2 text-xs text-gold-400 hover:text-gold-300 tracking-wide">
          <LogOut size={13} strokeWidth={1.75} />
          Se déconnecter
        </button>
      </div>
    </aside>
  )
}
