import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Spinner from './components/ui/Spinner'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import DemanderServiette from './pages/DemanderServiette'
import RetournerServiette from './pages/RetournerServiette'
import Cautions from './pages/Cautions'
import ServiettesDistribuees from './pages/ServiettesDistribuees'
import ServiettesNonRetournees from './pages/ServiettesNonRetournees'
import Rapports from './pages/Rapports'

function Protected({ roles, children }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="min-h-screen flex items-center justify-center"><Spinner label="Vérification de la session…" /></div>
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />
  return children
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route path="/" element={<Protected><Dashboard /></Protected>} />
      <Route path="/remise" element={<Protected roles={['receptionniste', 'agent_piscine', 'directeur']}><DemanderServiette /></Protected>} />
      <Route path="/retour" element={<Protected roles={['receptionniste', 'agent_piscine', 'directeur']}><RetournerServiette /></Protected>} />
      <Route path="/cautions" element={<Protected><Cautions /></Protected>} />
      <Route path="/distribuees" element={<Protected roles={['controleur', 'directeur']}><ServiettesDistribuees /></Protected>} />
      <Route path="/non-retournees" element={<Protected roles={['controleur', 'directeur']}><ServiettesNonRetournees /></Protected>} />
      <Route path="/rapports" element={<Protected roles={['directeur']}><Rapports /></Protected>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
