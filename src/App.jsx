import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Sobre from './pages/Sobre.jsx'
import Explorador from './pages/Explorador.jsx'

function App() {
  return <Routes><Route path="/" element={<Layout />}><Route index element={<Home />} /><Route path="sobre" element={<Sobre />} /><Route path="explorador" element={<Explorador />} /></Route></Routes>
}

export default App
