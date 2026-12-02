"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BattleSimulator = void 0;
// [COMPAÑERO 2 - EJERCICIO 9] Simulador de batallas por turnos
const comparator_js_1 = require("./comparator.js");
class BattleSimulator {
    speedComparator;
    constructor() {
        this.speedComparator = new comparator_js_1.Comparator((0, comparator_js_1.comparePokemonByStat)('speed'));
    }
    battle(p1, p2) {
        let rounds = 0;
        const maxRounds = 50; // Evita batallas infinitas
        const first = this.speedComparator.max(p1, p2);
        const second = first === p1 ? p2 : p1;
        let attacker = { pokemon: first, hp: first.hp };
        let defender = { pokemon: second, hp: second.hp };
        while (attacker.hp > 0 && defender.hp > 0 && rounds < maxRounds) {
            // Fórmula proporcional: la defensa reduce el daño sin anularlo
            const damage = Math.max(1, ((attacker.pokemon.attack * attacker.pokemon.attack) /
                (attacker.pokemon.attack + defender.pokemon.defense)) *
                0.5);
            defender.hp -= damage;
            rounds++;
            if (defender.hp <= 0) {
                break;
            }
            [attacker, defender] = [defender, attacker];
        }
        const winner = attacker.hp >= defender.hp ? attacker.pokemon : defender.pokemon;
        const loser = winner === attacker.pokemon ? defender.pokemon : attacker.pokemon;
        return {
            winner,
            loser,
            rounds,
            summary: `${winner.name} venció a ${loser.name} en ${rounds} rondas!`,
        };
    }
}
exports.BattleSimulator = BattleSimulator;
