// [COMPAÑERO 2 - EJERCICIOS 5 Y 6] Comparador genérico y selector de estadísticas
import { Pokemon, PokemonStat } from './types.js';

// [COMPAÑERO 2 - EJERCICIO 5]
export class Comparator<T> {
  private compareFunction: (a: T, b: T) => number;

  constructor(compareFunction: (a: T, b: T) => number) {
    this.compareFunction = compareFunction;
  }

  // TODO: Retornar el mayor entre a y b según compareFunction
  max(a: T, b: T): T {
    throw new Error('TODO: Implementar max');
  }

  // TODO: Retornar el menor entre a y b según compareFunction
  min(a: T, b: T): T {
    throw new Error('TODO: Implementar min');
  }

  // TODO: Retornar una copia ordenada ([...items].sort(...)) sin mutar el arreglo original
  sort(items: T[]): T[] {
    throw new Error('TODO: Implementar sort');
  }
}

// [COMPAÑERO 2 - EJERCICIO 6]
export function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// TODO: Retornar función de comparación (a, b) => number usando getProperty(a, stat) - getProperty(b, stat)
export function comparePokemonByStat(
  stat: PokemonStat
): (a: Pokemon, b: Pokemon) => number {
  throw new Error('TODO: Implementar comparePokemonByStat');
}