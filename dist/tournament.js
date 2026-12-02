"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tournament = void 0;
const comparator_js_1 = require("./comparator.js");
class Tournament {
    service;
    simulator;
    attackComparator;
    constructor(service, simulator) {
        this.service = service;
        this.simulator = simulator;
        this.attackComparator = new comparator_js_1.Comparator((0, comparator_js_1.comparePokemonByStat)('attack'));
    }
    async runTournament(pokemonIds) {
        console.log('🏆 Iniciando torneo...');
        let competitors = await this.service.getBatchResilient(pokemonIds);
        if (competitors.length === 0) {
            throw new Error('No hay competidores válidos para iniciar el torneo.');
        }
        console.log(`📋 ${competitors.length} competidores registrados\n`);
        const rankedByAttack = this.attackComparator.sort(competitors).reverse();
        console.log('📊 Ranking previo por ataque:');
        rankedByAttack.forEach((p, idx) => {
            console.log(`  ${idx + 1}. ${p.name} (ATK: ${p.attack}, HP: ${p.hp}, SPD: ${p.speed})`);
        });
        let round = 1;
        while (competitors.length > 1) {
            console.log(`\n⚔️ RONDA ${round}`);
            const nextRound = [];
            for (let i = 0; i < competitors.length; i += 2) {
                if (i + 1 < competitors.length) {
                    const p1 = competitors[i];
                    const p2 = competitors[i + 1];
                    console.log(`  ${p1.name} vs ${p2.name}`);
                    const result = this.simulator.battle(p1, p2);
                    console.log(`    ✅ ${result.summary}`);
                    nextRound.push(result.winner);
                }
                else {
                    console.log(`  ${competitors[i].name} pasa automáticamente`);
                    nextRound.push(competitors[i]);
                }
            }
            competitors = nextRound;
            round++;
        }
        const champion = competitors[0];
        console.log(`\n🎉 ¡${champion.name} es el CAMPEÓN!`);
        return champion;
    }
}
exports.Tournament = Tournament;
