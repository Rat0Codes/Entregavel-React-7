const API_URL = 'https://pokeapi.co/api/v2/pokemon'

export async function buscarPokemon(nome = 'pikachu') {
  const resposta = await fetch(`${API_URL}/${nome.toLowerCase().trim()}`)
  if (!resposta.ok) throw new Error('Não foi possível encontrar esse Pokémon.')
  return resposta.json()
}
