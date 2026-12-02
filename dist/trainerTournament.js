"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuitTournamentError = void 0;
exports.runInteractiveTrainerTournament = runInteractiveTrainerTournament;
// [INTERACTIVO - TORNEO DE ENTRENADORES] 7 personajes icónicos + Tú (6 Pokémon aleatorios)
const promises_1 = require("node:readline/promises");
const node_process_1 = require("node:process");
class QuitTournamentError extends Error {
    constructor(message = 'Has decidido salir del torneo.') {
        super(message);
        this.name = 'QuitTournamentError';
    }
}
exports.QuitTournamentError = QuitTournamentError;
// 7 personajes icónicos con equipos representativos (y el 8.º lugar será para "Tú")
const ICONIC_TRAINERS = [
    {
        id: 'red',
        name: 'Rojo',
        title: 'Campeón de Kanto / Mt. Silver',
        teamIdentifiers: ['pikachu', 'charizard', 'blastoise', 'venusaur', 'snorlax', 'lapras'],
    },
    {
        id: 'blue',
        name: 'Azul',
        title: 'Rival y Líder de Gimnasio',
        teamIdentifiers: ['pidgeot', 'alakazam', 'rhydon', 'arcanine', 'exeggutor', 'machamp'],
    },
    {
        id: 'cynthia',
        name: 'Cinthya',
        title: 'Campeona de Sinnoh',
        teamIdentifiers: ['garchomp', 'milotic', 'lucario', 'roserade', 'toxel', 'spiritomb'].map((n) => (n === 'toxel' ? 'togekiss' : n)),
    },
    {
        id: 'lance',
        name: 'Lance',
        title: 'Maestro Dragón de Johto/Kanto',
        teamIdentifiers: ['dragonite', 'gyarados', 'aerodactyl', 'charizard', 'kingdra', 'ampharos'],
    },
    {
        id: 'steven',
        name: 'Máximo (Steven)',
        title: 'Campeón de Hoenn',
        teamIdentifiers: ['metagross', 'aggron', 'skarmory', 'armaldo', 'cradily', 'claydol'],
    },
    {
        id: 'leon',
        name: 'Lionel (Leon)',
        title: 'Campeón Invicto de Galar',
        teamIdentifiers: ['charizard', 'dragapult', 'aegislash', 'haxorus', 'rhyperior', 'mr-rime'],
    },
    {
        id: 'misty',
        name: 'Misty',
        title: 'Líder Especialista en Agua',
        teamIdentifiers: ['starmie', 'gyarados', 'lapras', 'golduck', 'quagsire', 'politoed'],
    },
];
function shuffleArray(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}
function calculateTeamPower(team) {
    return team.reduce((sum, p) => sum + p.hp + p.attack * 1.3 + p.defense * 1.1 + p.speed * 1.2, 0);
}
function formatTeamList(team) {
    return team
        .map((p, idx) => `  ${idx + 1}. ${p.name} [${p.types.join('/')}] — HP:${p.hp} ATK:${p.attack} DEF:${p.defense} SPD:${p.speed}`)
        .join('\n');
}
async function fetchRandomPokemonPool(poolMode, count = 6) {
    const url = poolMode === 'gen1'
        ? 'https://pokeapi.co/api/v2/pokemon?limit=151'
        : 'https://pokeapi.co/api/v2/pokemon?limit=1025';
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Error HTTP ${response.status} al obtener la lista de Pokémon`);
    }
    const data = (await response.json());
    const names = data.results.map((r) => r.name);
    return shuffleArray(names).slice(0, count);
}
function getRoundLabel(competitorsCount, roundNumber) {
    if (competitorsCount === 2)
        return 'GRAN FINAL';
    if (competitorsCount === 4)
        return 'SEMIFINALES';
    if (competitorsCount === 8)
        return 'CUARTOS DE FINAL';
    return `RONDA ${roundNumber}`;
}
function printBracket(competitors, roundTitle) {
    console.log(`\n🗺️  BRACKET — ${roundTitle}`);
    console.log('─'.repeat(52));
    for (let i = 0; i < competitors.length; i += 2) {
        const left = competitors[i];
        const right = competitors[i + 1];
        if (right) {
            const tagL = left.isPlayer ? ' (TÚ)' : '';
            const tagR = right.isPlayer ? ' (TÚ)' : '';
            console.log(`  Mesa ${i / 2 + 1}: ${left.name}${tagL}  VS  ${right.name}${tagR}`);
        }
        else {
            const tagL = left.isPlayer ? ' (TÚ)' : '';
            console.log(`  Pase directo: ${left.name}${tagL}`);
        }
    }
    console.log('─'.repeat(52));
}
function simulateTrainerMatch(left, right, simulator) {
    let leftWins = 0;
    let rightWins = 0;
    const highlights = [];
    const duels = Math.min(left.team.length, right.team.length);
    for (let i = 0; i < duels; i++) {
        const res = simulator.battle(left.team[i], right.team[i]);
        const leftWonDuel = res.winner.id === left.team[i].id;
        if (leftWonDuel) {
            leftWins++;
        }
        else {
            rightWins++;
        }
        highlights.push(`Duelo ${i + 1}: ${left.team[i].name} vs ${right.team[i].name} → gana ${res.winner.name} (${res.rounds} rondas)`);
    }
    // En caso de empate en duelos individuales, desempata el poder total del equipo
    if (leftWins > rightWins) {
        return { winner: left, loser: right, highlights };
    }
    if (rightWins > leftWins) {
        return { winner: right, loser: left, highlights };
    }
    if (left.powerScore >= right.powerScore) {
        return { winner: left, loser: right, highlights };
    }
    return { winner: right, loser: left, highlights };
}
async function runInteractiveTrainerTournament(service, simulator) {
    const rl = (0, promises_1.createInterface)({ input: node_process_1.stdin, output: node_process_1.stdout });
    const ask = async (promptText) => {
        const answer = (await rl.question(promptText)).trim();
        const normalized = answer.toLowerCase();
        if (normalized === 'salir' || normalized === 's' || normalized === 'exit') {
            throw new QuitTournamentError();
        }
        return answer;
    };
    try {
        console.log('\n====================================================');
        console.log('👑 TORNEO DE ENTRENADORES (7 ICÓNICOS + TÚ)');
        console.log('====================================================');
        console.log('💡 Escribe "salir" en cualquier momento para abandonar el torneo.\n');
        // 1. Elegir pool de generaciones para tu equipo aleatorio de 6 Pokémon
        let poolMode = 'gen1';
        while (true) {
            const choice = (await ask('¿De qué generación quieres que salgan tus 6 Pokémon aleatorios?\n' +
                '  [1] Solo Primera Generación (151 Pokémon)\n' +
                '  [2] Todas las generaciones\n' +
                'Elige 1 o 2: ')).toLowerCase();
            if (choice === '1' || choice === 'gen1' || choice === 'primera') {
                poolMode = 'gen1';
                break;
            }
            if (choice === '2' || choice === 'all' || choice === 'todas') {
                poolMode = 'all';
                break;
            }
            console.log('⚠️ Opción no válida. Escribe 1, 2 o "salir".\n');
        }
        // 2. Generar tu equipo de 6 Pokémon y permitir rerollear
        let playerTeam = [];
        while (true) {
            console.log(`\n🎲 Generando 6 Pokémon aleatorios (${poolMode === 'gen1' ? '1.ª Generación' : 'Todas las generaciones'})...`);
            const randomNames = await fetchRandomPokemonPool(poolMode, 6);
            playerTeam = await service.getBatchResilient(randomNames);
            // Si algún nombre falló en la API, completamos hasta 6
            while (playerTeam.length < 6) {
                const extra = await fetchRandomPokemonPool(poolMode, 6 - playerTeam.length);
                const more = await service.getBatchResilient(extra);
                playerTeam.push(...more);
            }
            playerTeam = playerTeam.slice(0, 6);
            console.log('\n📋 TU EQUIPO POKÉMON:');
            console.log(formatTeamList(playerTeam));
            const decision = (await ask('\n¿Quieres iniciar con este equipo o rerollear?\n' +
                '  [i] Iniciar torneo con este equipo\n' +
                '  [r] Rerollear otros 6 Pokémon aleatorios\n' +
                'Elige [i / r]: ')).toLowerCase();
            if (decision === 'i' || decision === 'iniciar' || decision === 'si') {
                break;
            }
            if (decision === 'r' || decision === 'reroll' || decision === 'rerollear') {
                continue;
            }
            console.log('⚠️ Escribe "i" para iniciar, "r" para rerollear o "salir" para terminar.');
        }
        // 3. Cargar equipos de los 7 entrenadores icónicos
        console.log('\n⏳ Cargando equipos de los 7 entrenadores icónicos...');
        const competitors = [];
        for (const preset of ICONIC_TRAINERS) {
            const team = await service.getBatchResilient(preset.teamIdentifiers);
            competitors.push({
                id: preset.id,
                name: preset.name,
                title: preset.title,
                isPlayer: false,
                team,
                powerScore: calculateTeamPower(team),
            });
        }
        competitors.push({
            id: 'player',
            name: 'Tú',
            title: 'Retador del Torneo',
            isPlayer: true,
            team: playerTeam,
            powerScore: calculateTeamPower(playerTeam),
        });
        // Mezclamos posiciones iniciales de los 8 entrenadores
        let activeBracket = shuffleArray(competitors);
        let playerEliminated = false;
        let roundNumber = 1;
        console.log('\n✅ ¡8 entrenadores listos! Participantes:');
        activeBracket.forEach((c, idx) => {
            console.log(`  ${idx + 1}. ${c.name} — ${c.title} (${c.team.length} Pokémon)`);
        });
        // 4. Rondas eliminatorias hasta la final
        while (activeBracket.length > 1) {
            const roundTitle = getRoundLabel(activeBracket.length, roundNumber);
            printBracket(activeBracket, roundTitle);
            await ask('\nPresiona ENTER para simular esta ronda (o escribe "salir"): ');
            const nextRound = [];
            const eliminatedThisRound = [];
            for (let i = 0; i < activeBracket.length; i += 2) {
                if (i + 1 >= activeBracket.length) {
                    const byeCompetitor = activeBracket[i];
                    console.log(`  ⏭️  ${byeCompetitor.name} avanza automáticamente a la siguiente ronda.`);
                    nextRound.push(byeCompetitor);
                    continue;
                }
                const left = activeBracket[i];
                const right = activeBracket[i + 1];
                const { winner, loser, highlights } = simulateTrainerMatch(left, right, simulator);
                console.log(`\n⚔️  ${left.name} vs ${right.name}`);
                highlights.forEach((h) => console.log(`    • ${h}`));
                console.log(`    🏆 Ganador: ${winner.name} | ❌ Eliminado: ${loser.name}`);
                nextRound.push(winner);
                eliminatedThisRound.push(loser);
            }
            console.log(`\n📣 NARRACIÓN — ELIMINADOS EN ${roundTitle}:`);
            for (const loser of eliminatedThisRound) {
                console.log(`  💔 ${loser.name} (${loser.title}) queda eliminado del torneo.`);
                if (loser.isPlayer) {
                    playerEliminated = true;
                }
            }
            // Si el jugador perdió en esta ronda, darle opción explícita de salir o seguir observando
            if (playerEliminated) {
                const afterLoss = (await ask('\n😢 ¡Tu equipo ha sido eliminado! ¿Deseas salir del torneo o quedarte a ver el resto?\n' +
                    '  [salir] Abandonar ahora\n' +
                    '  [seguir] Continuar viendo cómo avanza el bracket\n' +
                    'Elige [salir / seguir]: ')).toLowerCase();
                if (afterLoss === 'salir' ||
                    afterLoss === 's' ||
                    afterLoss === 'exit' ||
                    afterLoss === 'abandonar') {
                    throw new QuitTournamentError('Saliste del torneo tras quedar eliminado.');
                }
                // Evita volver a preguntar en rondas posteriores si ya eligió seguir
                playerEliminated = false;
            }
            activeBracket = nextRound;
            roundNumber++;
        }
        const champion = activeBracket[0];
        console.log('\n====================================================');
        console.log(`🎉 ¡CAMPEÓN DEL TORNEO: ${champion.name.toUpperCase()} (${champion.title})!`);
        console.log('====================================================\n');
    }
    catch (error) {
        if (error instanceof QuitTournamentError) {
            console.log(`\n🚪 ${error.message} ¡Hasta la próxima!\n`);
            return;
        }
        throw error;
    }
    finally {
        rl.close();
    }
}
