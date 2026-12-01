// [COMPAÑERO 2 - EJERCICIO 9] Simulador de batallas por turnos
import { Comparator, comparePokemonByStat } from './comparator.js';
import { BattleResult, Pokemon } from './types.js';

export class BattleSimulator {
  private speedComparator: Comparator<Pokemon>;

  constructor() {
    this.speedComparator = new Comparator<Pokemon>(
      comparePokemonByStat('speed')
    );
  }

  // TODO:
  // 1. Determinar quién inicia con this.speedComparator.max(p1, p2).
  // 2. Mantener objetos locales { pokemon, hp } para attacker y defender.
  // 3. Bucle hasta maxRounds = 50:
  //    - daño = Math.max(1, ((atk * atk) / (atk + def)) * 0.5)
  //    - defender.hp -= daño; rounds++
  //    - si defender.hp <= 0 -> break
  //    - intercambiar attacker y defender
  // 4. Retornar BattleResult con winner, loser, rounds y summary.
  battle(p1: Pokemon, p2: Pokemon): BattleResult {
    throw new Error('TODO: Implementar battle');
  }
}