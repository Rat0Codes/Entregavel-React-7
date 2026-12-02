import { useState } from 'react'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import { buscarPokemon } from '../services/api.js'

function Explorador() {
  const [nome, setNome] = useState('pikachu')
  const [pokemon, setPokemon] = useState(null)
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')

  async function pesquisar(event) {
    event.preventDefault(); setCarregando(true); setErro('')
    try { setPokemon(await buscarPokemon(nome)); } catch (error) { setPokemon(null); setErro(error.message) } finally { setCarregando(false) }
  }

  return <section className="py-8"><p className="text-sm font-bold uppercase tracking-[0.2em] text-purplex">Parte 2 · serviço conectado</p><h1 className="mt-3 text-4xl font-black">Explorador de Pokémon</h1><p className="mt-3 text-slate-500 dark:text-slate-400">A função de API fica separada em <code>src/services/api.js</code>.</p><form onSubmit={pesquisar} className="mt-8 flex max-w-xl gap-3"><input value={nome} onChange={(event) => setNome(event.target.value)} className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-purplex dark:border-slate-700 dark:bg-slate-900" placeholder="nome do Pokémon" /><Button type="submit">{carregando ? 'Buscando...' : 'Buscar'}</Button></form>{erro && <p className="mt-5 rounded-xl bg-red-100 p-4 text-sm font-semibold text-red-700 dark:bg-red-950 dark:text-red-200">{erro}</p>}{pokemon && <Card className="mt-8 flex max-w-xl items-center gap-6"><img src={pokemon.sprites.front_default} alt={pokemon.name} className="h-28 w-28 rounded-2xl bg-purple-50 dark:bg-slate-800" /><div><p className="text-sm text-slate-400">Resultado da API</p><h2 className="mt-1 text-3xl font-black capitalize">{pokemon.name}</h2><p className="mt-2 text-sm text-slate-500">Altura: {pokemon.height / 10}m · Peso: {pokemon.weight / 10}kg</p></div></Card>}</section>
}

export default Explorador
