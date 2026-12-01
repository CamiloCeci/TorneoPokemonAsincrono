// [COMPAÑERO 2 - EJERCICIO 10] Torneo eliminatorio completo
import { BattleSimulator } from './battleSimulator.js';
import { Comparator, comparePokemonByStat } from './comparator.js';
import { PokemonService } from './pokemonService.js';
import { Pokemon } from './types.js';

export class Tournament {
  private service: PokemonService;
  private simulator: BattleSimulator;
  private attackComparator: Comparator<Pokemon>;

  constructor(service: PokemonService, simulator: BattleSimulator) {
    this.service = service;
    this.simulator = simulator;
    this.attackComparator = new Comparator<Pokemon>(
      comparePokemonByStat('attack')
    );
  }

  // TODO:
  // 1. Obtener competidores con this.service.getBatchResilient(pokemonIds).
  // 2. Lanzar Error si competitors.length === 0.
  // 3. Mostrar ranking previo ordenado por ataque usando this.attackComparator.sort().
  // 4. Ejecutar rondas eliminatorias de 2 en 2 (si queda 1 impar, pasa directo a la siguiente ronda).
  // 5. Retornar y anunciar al campeón.
  async runTournament(pokemonIds: (string | number)[]): Promise<Pokemon> {
    throw new Error('TODO: Implementar runTournament');
  }
}