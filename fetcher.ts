// [COMPAÑERO 1] Transformación y obtención asíncrona desde PokeAPI
import { retry } from './bonus/retry.js';
import { fetchWithTimeout } from './bonus/timeout.js';
import { Pokemon, PokemonAPIResponse } from './types.js';

export class PokemonNotFoundError extends Error {}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// [COMPAÑERO 1 - EJERCICIO 1]
export function transformPokemon(data: PokemonAPIResponse): Pokemon {
  const getStat = (statName: string): number => {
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
export async function fetchPokemon(
  identifier: string | number,
  maxAttempts: number = 3
): Promise<Pokemon> {
  const normalized = String(identifier).trim().toLowerCase();
  const url = `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(normalized)}`;

  return retry(
    async () => {
      const response = await fetchWithTimeout(fetch(url), 5000);

      // Un 404 es definitivo: no conviene reintentar
      if (response.status === 404) {
        throw new PokemonNotFoundError(`Pokémon no encontrado: ${identifier}`);
      }

      if (!response.ok) {
        throw new Error(`Error HTTP ${response.status} al obtener ${identifier}`);
      }

      const data = (await response.json()) as PokemonAPIResponse;
      return transformPokemon(data);
    },
    maxAttempts,
    (error) => !(error instanceof PokemonNotFoundError)
  );
}

// [COMPAÑERO 1 - EJERCICIO 3]
export async function fetchMultiplePokemon(
  identifiers: (string | number)[]
): Promise<Pokemon[]> {
  return Promise.all(identifiers.map((id) => fetchPokemon(id)));
}

// [COMPAÑERO 1 - EJERCICIO 4]
export async function fetchMultiplePokemonResilient(
  identifiers: (string | number)[]
): Promise<Pokemon[]> {
  const results = await Promise.allSettled(
    identifiers.map((id) => fetchPokemon(id))
  );

  const validPokemon: Pokemon[] = [];

  results.forEach((result, index) => {
    if (result.status === 'fulfilled') {
      validPokemon.push(result.value);
    } else {
      const reason =
        result.reason instanceof Error
          ? result.reason.message
          : String(result.reason);
      console.warn(`⚠️ No se pudo cargar "${identifiers[index]}": ${reason}`);
    }
  });

  return validPokemon;
}