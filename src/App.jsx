import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { SplashScreen } from './components/SplashScreen'
import { useAuth } from './context/AuthContext'
import { Agenda } from './pages/Agenda'
import { Auth } from './pages/Auth'
import { Clients } from './pages/Clients'
import { Finances } from './pages/Finances'
import { Services } from './pages/Services'
import { Settings } from './pages/Settings'
import { StandaloneNavGuard } from './components/StandaloneNavGuard'

export default function App() {
  const { user, loading } = useAuth()
  const [minSplashDone, setMinSplashDone] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setMinSplashDone(true), 700)
    return () => clearTimeout(timer)
  }, [])

  const showSplash = loading || !minSplashDone

  return (
    <MotionConfig reducedMotion="user">
      <SplashScreen visible={showSplash} />
      <StandaloneNavGuard />
      {!loading ? (
        <Routes>
          <Route path="/entrar" element={<Auth />} />
          <Route element={user ? <Layout /> : <Navigate to="/entrar" replace />}>
            <Route path="/" element={<Agenda />} />
            <Route path="/servicios" element={<Services />} />
            <Route path="/clientas" element={<Clients />} />
            <Route path="/finanzas" element={<Finances />} />
            <Route path="/ajustes" element={<Settings />} />
          </Route>
          <Route path="*" element={<Navigate to={user ? '/' : '/entrar'} replace />} />
        </Routes>
      ) : null}
    </MotionConfig>
  )
}
