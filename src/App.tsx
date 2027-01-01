import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Footer, Navbar } from './components/Layout'
import Inicio from './pages/Inicio'
import Programa from './pages/Programa'
import ProgramaReligioso from './pages/ProgramaReligioso'
import GaleriaPronto from './pages/GaleriaPronto'
import Revista from './pages/Revista'
import RevistaPronto from './pages/RevistaPronto'
import { REVISTA_LISTA } from './data/feria'

function ArribaAlCambiar() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <ArribaAlCambiar />
      <Navbar />
      <main className="grow">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/programa" element={<Programa />} />
          <Route path="/programa-religioso" element={<ProgramaReligioso />} />
          <Route path="/revista" element={REVISTA_LISTA ? <Revista /> : <RevistaPronto />} />
          <Route path="/galeria" element={<GaleriaPronto />} />
          <Route path="*" element={<Inicio />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
