// [COMPAÑERO 1 - EJERCICIO 7] Caché genérica con métricas de uso
import { CacheStats } from './types.js';

export class Cache<K, V> {
  private cache: Map<K, V>;
  private hits: number = 0;
  private misses: number = 0;

  constructor() {
    this.cache = new Map();
  }

  // TODO: Si existe la clave, incrementar hits y retornar valor; si no, incrementar misses y retornar undefined
  get(key: K): V | undefined {
    throw new Error('TODO: Implementar get');
  }

  // TODO: Almacenar o actualizar clave-valor
  set(key: K, value: V): void {
    throw new Error('TODO: Implementar set');
  }

  // TODO: Verificar existencia sin modificar hits/misses
  has(key: K): boolean {
    throw new Error('TODO: Implementar has');
  }

  // TODO: Eliminar clave específica
  delete(key: K): boolean {
    throw new Error('TODO: Implementar delete');
  }

  // TODO: Limpiar Map y reiniciar hits y misses a 0
  clear(): void {
    throw new Error('TODO: Implementar clear');
  }

  // TODO: Retornar cantidad de elementos almacenados
  size(): number {
    throw new Error('TODO: Implementar size');
  }

  // TODO: Retornar { hits, misses, size, hitRate } (ej. "40.0%" o "0.0%" si no hubo consultas)
  getStats(): CacheStats {
    throw new Error('TODO: Implementar getStats');
  }
}