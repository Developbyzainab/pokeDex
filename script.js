const poke_container = document.getElementById('poke-container')
const pokemon_count = 150

// Colors for types
const colors = {
  fire: '#FDDFDF',
  grass: '#defde0',
  electric: '#fcf7de',
  water: '#def3fd',
  ground: '#f4e7da',
  rock: '#d5d5d4',
  fairy: '#fceaff',
  poison: '#98d7af',
  bug: '#f8d7a5',
  dragon: '#97b3e6',
  psychic: '#eaeda1',
  flying: '#f5f5f5',
  fighting: '#e6e0d4',
  normal: '#f5f5f5',
}

// All possible types
const main_types = Object.keys(colors)

const fetchPokemons = async () => {
  for (let i = 1; i <= pokemon_count; i++) {
    await getPokemon(i)
  }
}

const getPokemon = async (id) => {
  const url = `https://pokeapi.co/api/v2/pokemon/${id}`
  const res = await fetch(url)
  const data = await res.json()   // ✅ await added
  createPokemonCard(data)
}

const createPokemonCard = (pokemon) => {
  const pokemonEl = document.createElement('div')
  pokemonEl.classList.add('pokemon')

  // Capitalize first letter of name
  const name = pokemon.name[0].toUpperCase() + pokemon.name.slice(1)
  const id = pokemon.id.toString().padStart(3, '0')

  // get type
  const poke_types = pokemon.types.map(type => type.type.name)
  const type = main_types.find(type => poke_types.indexOf(type) > -1)

  const color = colors[type]  // ✅ fixed variable

  pokemonEl.style.backgroundColor = color

  const pokemonInnerHTML = `
    <div class="img-container">
      <img src="${pokemon.sprites.front_default}" alt="${name}">
    </div>
    <div class="info">
      <span class="number">#${id}</span>
      <h3 class="name">${name}</h3>
      <small class="type">Type: <span>${type}</span></small>
    </div>
  `

  pokemonEl.innerHTML = pokemonInnerHTML
  poke_container.appendChild(pokemonEl)
}

// Start fetching
fetchPokemons()
