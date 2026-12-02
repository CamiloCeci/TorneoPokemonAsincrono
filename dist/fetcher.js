"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PokemonNotFoundError = void 0;
exports.sleep = sleep;
exports.transformPokemon = transformPokemon;
exports.fetchPokemon = fetchPokemon;
exports.fetchMultiplePokemon = fetchMultiplePokemon;
exports.fetchMultiplePokemonResilient = fetchMultiplePokemonResilient;
// [COMPAÑERO 1] Transformación y obtención asíncrona desde PokeAPI
const retry_js_1 = require("./bonus/retry.js");
const timeout_js_1 = require("./bonus/timeout.js");
class PokemonNotFoundError extends Error {
}
exports.PokemonNotFoundError = PokemonNotFoundError;
function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
// [COMPAÑERO 1 - EJERCICIO 1]
function transformPokemon(data) {
    const getStat = (statName) => {
        const stat = data.stats.find((s) => s.stat.name === statName);
        return stat ? stat.base_stat : 0;
    };
    return {
        id: data.id,
        name: data.name,
        hp: getStat('hp'),
        attack: getStat('attack'),
        defense: getStat('defense'),
        speed: getStat('speed'),
        types: data.types.map((t) => t.type.name),
    };
}
// [COMPAÑERO 1 - EJERCICIO 2 + BONUS 1 Y 3.1]
async function fetchPokemon(identifier, maxAttempts = 3) {
    const normalized = String(identifier).trim().toLowerCase();
    const url = `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(normalized)}`;
    return (0, retry_js_1.retry)(async () => {
        const response = await (0, timeout_js_1.fetchWithTimeout)(fetch(url), 5000);
        // Un 404 es definitivo: no conviene reintentar
        if (response.status === 404) {
            throw new PokemonNotFoundError(`Pokémon no encontrado: ${identifier}`);
        }
        if (!response.ok) {
            throw new Error(`Error HTTP ${response.status} al obtener ${identifier}`);
        }
        const data = (await response.json());
        return transformPokemon(data);
    }, maxAttempts, (error) => !(error instanceof PokemonNotFoundError));
}
// [COMPAÑERO 1 - EJERCICIO 3]
async function fetchMultiplePokemon(identifiers) {
    return Promise.all(identifiers.map((id) => fetchPokemon(id)));
}
// [COMPAÑERO 1 - EJERCICIO 4]
async function fetchMultiplePokemonResilient(identifiers) {
    const results = await Promise.allSettled(identifiers.map((id) => fetchPokemon(id)));
    const validPokemon = [];
    results.forEach((result, index) => {
        if (result.status === 'fulfilled') {
            validPokemon.push(result.value);
        }
        else {
            const reason = result.reason instanceof Error
                ? result.reason.message
                : String(result.reason);
            console.warn(`⚠️ No se pudo cargar "${identifiers[index]}": ${reason}`);
        }
    });
    return validPokemon;
}
