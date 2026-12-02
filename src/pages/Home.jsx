import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'

function Home() {
  return <section className="py-8 sm:py-16"><div className="max-w-3xl"><p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-purplex">Entrega parcial · projeto final</p><h1 className="text-5xl font-black tracking-tight sm:text-7xl">Uma base simples para ideias <span className="text-purplex">maiores.</span></h1><p className="mt-6 max-w-2xl text-lg leading-8 text-slate-500 dark:text-slate-400">Este é o esqueleto do projeto final: organizado, responsivo e pronto para crescer com novas funcionalidades.</p><Link to="/explorador"><Button className="mt-8">Testar integração de API →</Button></Link></div><div className="mt-14 grid gap-5 sm:grid-cols-3"><Card><p className="text-3xl">🧩</p><h2 className="mt-5 font-bold">Componentes</h2><p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Button, Card, Header e Footer reutilizáveis.</p></Card><Card><p className="text-3xl">🗂️</p><h2 className="mt-5 font-bold">Rotas</h2><p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Três páginas organizadas com React Router.</p></Card><Card><p className="text-3xl">🎨</p><h2 className="mt-5 font-bold">Temas</h2><p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Preferência salva no localStorage.</p></Card></div></section>
}

export default Home
