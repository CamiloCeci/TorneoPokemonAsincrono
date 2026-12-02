"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PokemonService = void 0;
// [COMPAÑERO 1 - EJERCICIO 8] Servicio con deduplicación de promesas en vuelo
const cache_js_1 = require("./cache.js");
const fetcher_js_1 = require("./fetcher.js");
class PokemonService {
    cache;
    constructor() {
        this.cache = new cache_js_1.Cache();
    }
    normalizeKey(identifier) {
        return String(identifier).trim().toLowerCase();
    }
    async getPokemon(identifier) {
        const key = this.normalizeKey(identifier);
        const cached = this.cache.get(key);
        if (cached) {
            console.log(`✅ Cache hit: ${identifier}`);
            return cached;
        }
        console.log(`🌐 Fetching: ${identifier}`);
        const requestPromise = (0, fetcher_js_1.fetchPokemon)(key)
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
    async getBatch(identifiers) {
        return Promise.all(identifiers.map((id) => this.getPokemon(id)));
    }
    async getBatchResilient(identifiers) {
        const results = await Promise.allSettled(identifiers.map((id) => this.getPokemon(id)));
        const validPokemon = [];
        results.forEach((result, index) => {
            if (result.status === 'fulfilled') {
                validPokemon.push(result.value);
            }
            else {
                const reason = result.reason instanceof Error
                    ? result.reason.message
                    : String(result.reason);
                console.warn(`⚠️ Omitiendo "${identifiers[index]}": ${reason}`);
            }
        });
        return validPokemon;
    }
    clearCache() {
        this.cache.clear();
    }
    getCacheSize() {
        return this.cache.size();
    }
    getCacheStats() {
        return this.cache.getStats();
    }
}
exports.PokemonService = PokemonService;
