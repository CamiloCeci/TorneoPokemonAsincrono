"use strict";
// [COMPAÑERO 2 - BONUS 2] Obtención de 8 Pokémon aleatorios sin repetir de la 1.ª generación
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRandomGen1PokemonNames = getRandomGen1PokemonNames;
async function getRandomGen1PokemonNames(count = 8) {
    const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151');
    if (!response.ok) {
        throw new Error(`Error HTTP ${response.status} al obtener la lista de Pokémon de Gen 1`);
    }
    const data = (await response.json());
    const pool = data.results.map((item) => item.name);
    if (count > pool.length) {
        throw new Error(`No se pueden seleccionar ${count} Pokémon únicos de un total de ${pool.length}`);
    }
    // Mezcla Fisher-Yates para garantizar selección aleatoria sin repetidos
    for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, count);
}
