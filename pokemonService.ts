// [COMPAÑERO 1 - EJERCICIO 8] Servicio con deduplicación de promesas en vuelo
import { Cache } from './cache.js';
import { fetchPokemon } from './fetcher.js';
import { CacheStats, Pokemon } from './types.js';

export class PokemonService {
  private cache: Cache<string, Promise<Pokemon>>;

  constructor() {
    this.cache = new Cache();
  }

  private normalizeKey(identifier: string | number): string {
    return String(identifier).trim().toLowerCase();
  }

  async getPokemon(identifier: string | number): Promise<Pokemon> {
    const key = this.normalizeKey(identifier);
    const cached = this.cache.get(key);

    if (cached) {
      console.log(`✅ Cache hit: ${identifier}`);
      return cached;
    }

    console.log(`🌐 Fetching: ${identifier}`);

    const requestPromise = fetchPokemon(key)
      .then((pokemon) => {
        this.cache.set(String(pokemon.id), requestPromise);
        this.cache.set(pokemon.name.toLowerCase(), requestPromise);
        return pokemon;
      })
      .catch((error) => {
        this.cache.delete(key);
        throw error;
      });

    this.cache.set(key, requestPromise);
    return requestPromise;
  }

  async getBatch(identifiers: (string | number)[]): Promise<Pokemon[]> {
    return Promise.all(identifiers.map((id) => this.getPokemon(id)));
  }

  async getBatchResilient(identifiers: (string | number)[]): Promise<Pokemon[]> {
    const results = await Promise.allSettled(
      identifiers.map((id) => this.getPokemon(id))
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
        console.warn(`⚠️ Omitiendo "${identifiers[index]}": ${reason}`);
      }
    });

    return validPokemon;
  }

  clearCache(): void {
    this.cache.clear();
  }

  getCacheSize(): number {
    return this.cache.size();
  }

  getCacheStats(): CacheStats {
    return this.cache.getStats();
  }
}