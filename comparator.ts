import { Pokemon, PokemonStat } from './types.js';

export class Comparator<T> {
  private compareFunction: (a: T, b: T) => number;

  constructor(compareFunction: (a: T, b: T) => number) {
    this.compareFunction = compareFunction;
  }

  max(a: T, b: T): T {
    return this.compareFunction(a, b) > 0 ? a : b;
  }

  min(a: T, b: T): T {
    return this.compareFunction(a, b) < 0 ? a : b;
  }

  sort(items: T[]): T[] {
    return [...items].sort(this.compareFunction);
  }
}

export function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

export function comparePokemonByStat(
  stat: PokemonStat
): (a: Pokemon, b: Pokemon) => number {
  return (a: Pokemon, b: Pokemon) => {
    return getProperty(a, stat) - getProperty(b, stat);
  };
}