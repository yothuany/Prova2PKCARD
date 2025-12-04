import { useState, useEffect, useRef } from 'react'
import './App.css'
import PokemonCard from './components/PokemonCard.jsx'
import pokemonIcon from  './image/pokemon.png';


function App() {
  const [pokemon, setPokemon] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const namesCacheRef = useRef(null)

  // Carregar lista de nomes (cache) uma vez para suportar buscas por iniciais
  useEffect(() => {
    let mounted = true
    async function fetchNames() {
      try {
        const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=100000')
        if (!res.ok) return
        const data = await res.json()
        if (mounted) {
          namesCacheRef.current = data.results?.map((r) => r.name) || []
        }
      } catch {
        // não bloquear a app caso a lista falhe; fallback será tentativa direta por nome
        namesCacheRef.current = null
      }
    }
    fetchNames()
    return () => {
      mounted = false
    }
  }, [])

  const buscarPokemon = async (nome) => {
    const termo = nome?.trim().toLowerCase()
    if (!termo) {
      setError('Por favor, digite o nome ou iniciais de um Pokémon.')
      setPokemon(null)
      return
    }

    setLoading(true)
    setError(null)

    try {
      // Tenta buscar por nome exato primeiro
      let res = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(termo)}`)

      if (!res.ok) {
        // Se não encontrou por nome, tenta buscar por iniciais usando o cache de nomes
        if (namesCacheRef.current && namesCacheRef.current.length > 0) {
          const encontrado = namesCacheRef.current.find((n) =>
            n.startsWith(termo)
          )
          if (!encontrado) {
            throw new Error('Pokémon não encontrado.')
          }
          res = await fetch(`https://pokeapi.co/api/v2/pokemon/${encontrado}`)
          if (!res.ok) throw new Error('Erro ao buscar dados do Pokémon.')
        } else {
          // fallback: sem cache, indica não encontrado
          throw new Error('Pokémon não encontrado.')
        }
      }

      const data = await res.json()
      setPokemon(data)
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message || 'Erro ao buscar Pokémon.')
      } else {
        setError('Erro ao buscar Pokémon.')
      }
      setPokemon(null)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    buscarPokemon(searchTerm)
  }

  return (
    <div className="app-container">
      <header className="header">
         <h1 className="titulo-principal">
        <img src={pokemonIcon} alt="Lupa" className="pokemon-icon" /> Buscador de Pokémon
      </h1>
        <p className="subtitulo">Encontre seu Pokémon favorito!</p>
      </header>

      <div className="search-section">
        <form onSubmit={handleSubmit} className="search-form" aria-label="Formulário de busca de Pokémon">
          <input
            id="search"
            type="text"
            className="search-input"
            placeholder="Digite o nome ou iniciais do Pokémon (ex.: pika ou pikachu)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Nome do Pokémon"
          />
          <button type="submit" className="search-button" disabled={loading}>
            {loading ? 'Buscando...' : 'Buscar'}
          </button>
        </form>
      </div>

      {error && (
        <div className="erro-message" role="alert" aria-live="assertive">
          <p>⚠️ {error}</p>
        </div>
      )}

      {loading && (
        <div className="loading" aria-live="polite">
          <p>Carregando Pokémon...</p>
        </div>
      )}

      {pokemon && !loading && (
        <PokemonCard pokemon={pokemon} />
      )}

      {!pokemon && !loading && !error && (
        <div className="welcome-message">
          <p>👋 Bem-vindo! Digite o nome de um Pokémon para começar.</p>
        </div>
      )}
    </div>
  )
}

export default App
