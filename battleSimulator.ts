// [COMPAÑERO 2 - EJERCICIO 9] Simulador de batallas por turnos
import { Comparator, comparePokemonByStat } from './comparator.js';
import { Pokemon } from './types';
import { getTypeMultiplier } from './bonus/typeEffectiveness.js';

export interface BattleResult {
  winner: Pokemon;
  loser: Pokemon;
  rounds: number;
  summary: string;
}

export class BattleSimulator {
  private speedComparator: Comparator<Pokemon>;

  constructor() {
    this.speedComparator = new Comparator<Pokemon>(
      comparePokemonByStat('speed')
    );
  }

  battle(p1: Pokemon, p2: Pokemon): BattleResult {
    let rounds = 0;
    const maxRounds = 50; // Evita batallas infinitas

    const first = this.speedComparator.max(p1, p2);
    const second = first === p1 ? p2 : p1;

    let attacker = { pokemon: first, hp: first.hp };
    let defender = { pokemon: second, hp: second.hp };

    while (attacker.hp > 0 && defender.hp > 0 && rounds < maxRounds) {
      // Fórmula proporcional: la defensa reduce el daño sin anularlo
      const basedamage = Math.max(
        1,
        ((attacker.pokemon.attack * attacker.pokemon.attack) /
          (attacker.pokemon.attack + defender.pokemon.defense)) * 0.5
      );

      const multiplier = getTypeMultiplier(
        attacker.pokemon.types,
        defender.pokemon.types
      );

      const damage = Math.max(1, basedamage * multiplier);
      defender.hp -= damage;
      rounds++;

      if (defender.hp <= 0) {
        break;
      }

      [attacker, defender] = [defender, attacker];
    }

    const winner =
      attacker.hp >= defender.hp ? attacker.pokemon : defender.pokemon;
    const loser =
      winner === attacker.pokemon ? defender.pokemon : attacker.pokemon;

    return {
      winner,
      loser,
      rounds,
      summary: `${winner.name} venció a ${loser.name} en ${rounds} rondas!`,
    };
  }
}