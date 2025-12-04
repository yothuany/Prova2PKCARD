import './PokemonCard.css'

function PokemonCard({ pokemon }) {
  if (!pokemon) return null

  const tipos = pokemon.types?.map((t) => t.type.name) || []
  const habilidades = pokemon.abilities?.map((ab) => ab.ability.name) || []
  const stats = pokemon.stats || []

  const image =
    pokemon.sprites?.other?.['official-artwork']?.front_default ||
    pokemon.sprites?.front_default ||
    ''

  const pesoKg = pokemon.weight ? (pokemon.weight / 10).toFixed(1) : '—'
  const alturaM = pokemon.height ? (pokemon.height / 10).toFixed(2) : '—'

  return (
    <div className="pokemon-card">
      <div className="pokemon-header">
        <h2 className="pokemon-nome">{pokemon.name}</h2>
        <span className="pokemon-id">#{pokemon.id}</span>
      </div>

      <div className="pokemon-imagem-container">
        {image ? (
          <img
            src={image}
            alt={`Imagem oficial de ${pokemon.name}`}
            className="pokemon-imagem"
            onError={(e) => {
              e.target.style.display = 'none'
            }}
          />
        ) : (
          <div style={{ color: 'white' }}>Imagem indisponível</div>
        )}
      </div>

      <div className="pokemon-info">
        <div className="info-section">
          <h3>Tipos</h3>
          <div className="tipos-container">
            {tipos.length > 0 ? (
              tipos.map((tipo) => (
                <span key={tipo} className={`tipo-badge tipo-${tipo}`}>
                  {tipo}
                </span>
              ))
            ) : (
              <span>—</span>
            )}
          </div>
        </div>

        <div className="info-section">
          <h3>Estatísticas</h3>
          <div className="stats-container">
            {stats.length > 0 ? (
              stats.map((stat) => (
                <div key={stat.stat.name} className="stat-item">
                  <span className="stat-name">{stat.stat.name}:</span>
                  <span className="stat-value">{stat.base_stat}</span>
                </div>
              ))
            ) : (
              <div>—</div>
            )}
          </div>
        </div>

        <div className="info-section">
          <h3>Habilidades</h3>
          <div className="habilidades-container">
            {habilidades.length > 0 ? (
              habilidades.map((hab) => (
                <span key={hab} className="habilidade-badge">
                  {hab}
                </span>
              ))
            ) : (
              <span>—</span>
            )}
          </div>
        </div>

        <div className="info-section">
          <h3>Peso e Altura</h3>
          <div className="peso-altura">
            <p>Peso: {pesoKg} kg</p>
            <p>Altura: {alturaM} m</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PokemonCard
