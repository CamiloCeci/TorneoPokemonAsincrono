// [COMPARTIDO - BASE INICIAL] Tipos y modelo de dominio del torneo

export interface PokemonAPIResponse {
  id: number;
  name: string;
  stats: Array<{
    base_stat: number;
    stat: {
      name: string;
    };
  }>;
  types: Array<{
    type: {
      name: string;
    };
  }>;
}

export interface Pokemon {
  id: number;
  name: string;
  hp: number;
  attack: number;
  defense: number;
  speed: number;
  types: string[];
}

export type PokemonStat = keyof Pick<Pokemon, 'hp' | 'attack' | 'defense' | 'speed'>;

export interface CacheStats {
  hits: number;
  misses: number;
  size: number;
  hitRate: string;
}

export interface BattleResult {
  winner: Pokemon;
  loser: Pokemon;
  rounds: number;
  summary: string;
}