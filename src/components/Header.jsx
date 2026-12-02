import { NavLink } from 'react-router-dom'
import { useTheme } from '../hooks/useTheme.js'

function Header() {
  const { tema, alternarTema } = useTheme()
  const linkClass = ({ isActive }) => `rounded-lg px-3 py-2 text-sm font-semibold ${isActive ? 'bg-purplex text-white' : 'text-slate-500 hover:text-purplex dark:text-slate-400'}`
  return <header className="border-b border-slate-200 bg-white/90 dark:border-slate-800 dark:bg-slate-950/90"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4 lg:px-8"><NavLink to="/" className="flex items-center gap-3 font-black"><span className="grid h-9 w-9 place-items-center rounded-xl bg-purplex text-white">B</span> BaseLab</NavLink><nav className="flex items-center gap-1"><NavLink to="/" end className={linkClass}>Início</NavLink><NavLink to="/explorador" className={linkClass}>Explorador</NavLink><NavLink to="/sobre" className={linkClass}>Sobre</NavLink></nav><button onClick={alternarTema} className="rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700" aria-label="Alternar tema">{tema === 'light' ? '🌙' : '☀️'}</button></div></header>
}

export default Header
