import Card from '../components/Card.jsx'

function Sobre() {
  return <section className="mx-auto max-w-3xl py-8"><p className="text-sm font-bold uppercase tracking-[0.2em] text-purplex">Parte 1 · planejamento</p><h1 className="mt-3 text-4xl font-black">Sobre o projeto</h1><Card className="mt-8"><h2 className="text-xl font-bold">Escopo inicial</h2><ul className="mt-5 space-y-3 text-slate-600 dark:text-slate-300"><li>✓ Estrutura de pastas organizada por responsabilidade.</li><li>✓ Navegação entre páginas com um layout comum.</li><li>✓ Componentes visuais reutilizáveis com Tailwind.</li><li>✓ Integração com API pública para validar a arquitetura.</li><li>✓ Tema claro/escuro compartilhado pelo Context API.</li></ul></Card></section>
}

export default Sobre
