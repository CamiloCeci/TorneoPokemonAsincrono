// [COMPAÑERO 1] Transformación y obtención asíncrona desde PokeAPI
import { Pokemon, PokemonAPIResponse } from './types.js';

export class PokemonNotFoundError extends Error {}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// [COMPAÑERO 1 - EJERCICIO 1]
// TODO: Transformar PokemonAPIResponse a Pokemon usando .find() para "hp", "attack", "defense", "speed"
// y .map() para extraer los nombres de types.
export function transformPokemon(data: PokemonAPIResponse): Pokemon {
  throw new Error('TODO: Implementar transformPokemon');
}

// [COMPAÑERO 1 - EJERCICIO 2]
// TODO:
// 1. Normalizar identifier (String(identifier).trim().toLowerCase()) y usar encodeURIComponent en la URL.
// 2. Bucle de intentos (1..maxAttempts) con try/catch y fetch().
// 3. Si response.status === 404 -> lanzar PokemonNotFoundError (NO reintentar).
// 4. Si !response.ok -> lanzar Error con código HTTP.
// 5. En catch: relanzar si es PokemonNotFoundError o attempt >= maxAttempts.
// 6. Si es transitorio: esperar 300 * 2 ** (attempt - 1) ms con sleep() e imprimir "🔁 Reintento ...".
export async function fetchPokemon(
  identifier: string | number,
  maxAttempts: number = 3
): Promise<Pokemon> {
  throw new Error('TODO: Implementar fetchPokemon');
}

// [COMPAÑERO 1 - EJERCICIO 3]
// TODO: Lanzar todas las peticiones en paralelo con identifiers.map(...) + Promise.all().
export async function fetchMultiplePokemon(
  identifiers: (string | number)[]
): Promise<Pokemon[]> {
  throw new Error('TODO: Implementar fetchMultiplePokemon');
}

// [COMPAÑERO 1 - EJERCICIO 4]
// TODO: Usar Promise.allSettled() para conservar los válidos y registrar console.warn() en los rechazados.
export async function fetchMultiplePokemonResilient(
  identifiers: (string | number)[]
): Promise<Pokemon[]> {
  throw new Error('TODO: Implementar fetchMultiplePokemonResilient');
}