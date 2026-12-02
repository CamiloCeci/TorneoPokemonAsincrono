"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cache = void 0;
class Cache {
    cache;
    hits = 0;
    misses = 0;
    constructor() {
        this.cache = new Map();
    }
    get(key) {
        if (this.cache.has(key)) {
            this.hits++;
            return this.cache.get(key);
        }
        this.misses++;
        return undefined;
    }
    set(key, value) {
        this.cache.set(key, value);
    }
    has(key) {
        return this.cache.has(key);
    }
    delete(key) {
        return this.cache.delete(key);
    }
    clear() {
        this.cache.clear();
        this.hits = 0;
        this.misses = 0;
    }
    size() {
        return this.cache.size;
    }
    getStats() {
        const total = this.hits + this.misses;
        const hitRate = total === 0 ? '0.0%' : `${((this.hits / total) * 100).toFixed(1)}%`;
        return {
            hits: this.hits,
            misses: this.misses,
            size: this.cache.size,
            hitRate,
        };
    }
}
exports.Cache = Cache;
