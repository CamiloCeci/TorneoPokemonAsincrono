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

  // TODO:
  // 1. Buscar promesa en caché por key normalizada. Si existe, log "✅ Cache hit: ..." y retornarla.
  // 2. Si no existe, log "🌐 Fetching: ...", crear requestPromise = fetchPokemon(key):
  //    - .then(pokemon => registrar también String(pokemon.id) y pokemon.name.toLowerCase(), retornar pokemon)
  //    - .catch(err => this.cache.delete(key); throw err)
  // 3. Guardar requestPromise en this.cache.set(key, requestPromise) antes de retornarla.
  async getPokemon(identifier: string | number): Promise<Pokemon> {
    throw new Error('TODO: Implementar getPokemon');
  }

  // TODO: Ejecutar getPokemon en paralelo con Promise.all()
  async getBatch(identifiers: (string | number)[]): Promise<Pokemon[]> {
    throw new Error('TODO: Implementar getBatch');
  }

  // TODO: Igual que getBatch pero con Promise.allSettled() y console.warn() para fallos
  async getBatchResilient(identifiers: (string | number)[]): Promise<Pokemon[]> {
    throw new Error('TODO: Implementar getBatchResilient');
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