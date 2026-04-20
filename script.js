const pokedexContainer = document.getElementById('pokedex-container');

const fetchPokemons = async (amount) => {
    for (let i = 1; i <= amount; i++) {
        await getPokemon(i);
    }
};

const getPokemon = async (id) => {
    const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
    const res = await fetch(url);
    const pokemon = await res.json();
    createPokemonCard(pokemon);
};

function createPokemonCard(pokemon) {
    const pokemonEl = document.createElement('div');
    pokemonEl.classList.add('pokemon-card');

    // Extraer datos necesarios
    const name = pokemon.name[0].toUpperCase() + pokemon.name.slice(1);
    const id = pokemon.id.toString().padStart(3, '0');
    const type = pokemon.types[0].type.name;
    const sprite = pokemon.sprites.front_default;

    const pokemonInnerHTML = `
        <div class="img-container">
            <img src="${sprite}" alt="${name}" class="pokemon-img">
        </div>
        <div class="info">
            <span class="number">#${id}</span>
            <h3 class="name">${name}</h3>
            <small class="type">Tipo: <span>${type}</span></small>
        </div>
    `;

    pokemonEl.innerHTML = pokemonInnerHTML;
    pokedexContainer.appendChild(pokemonEl);
}

// Ejecutar para los primeros 150
fetchPokemons(150);