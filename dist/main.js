"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// [COMPARTIDO / INTEGRACIÓN - PARTE 5 + BONUS] Experimentos medidos y pruebas completas
const battleSimulator_js_1 = require("./battleSimulator.js");
const randomGen1_js_1 = require("./bonus/randomGen1.js");
const retry_js_1 = require("./bonus/retry.js");
const timeout_js_1 = require("./bonus/timeout.js");
const typeEffectiveness_js_1 = require("./bonus/typeEffectiveness.js");
const fetcher_js_1 = require("./fetcher.js");
const pokemonService_js_1 = require("./pokemonService.js");
const tournament_js_1 = require("./tournament.js");
const trainerTournament_js_1 = require("./trainerTournament.js");
async function runBonusTests(service, tournament) {
    console.log('\n========================================');
    console.log('🌟 PRUEBAS DE BONUS');
    console.log('========================================');
    // Bonus 1: fetchWithTimeout con limpieza en .finally()
    console.log('\n--- Bonus 1: Timeout limpio ---');
    const fastPikachu = await (0, timeout_js_1.fetchWithTimeout)((0, fetcher_js_1.fetchPokemon)(25), 5000);
    console.log(`Respuesta a tiempo con timeout limpio: ${fastPikachu.name}`);
    try {
        await (0, timeout_js_1.fetchWithTimeout)(new Promise((resolve) => setTimeout(resolve, 200)), 50);
    }
    catch (err) {
        console.log('Timeout disparado correctamente:', err instanceof Error ? err.message : String(err));
    }
    // Bonus 3.1: retry<T>() genérico
    console.log('\n--- Bonus 3.1: Reintentos genéricos retry<T> ---');
    let flakyAttempts = 0;
    const flakyResult = await (0, retry_js_1.retry)(async () => {
        flakyAttempts++;
        if (flakyAttempts < 2) {
            throw new Error('Fallo temporal simulado en retry()');
        }
        return 'Éxito al segundo intento';
    }, 3);
    console.log('Resultado de retry():', flakyResult);
    // Bonus 3.2: Efectividad de tipos
    console.log('\n--- Bonus 3.2: Tabla de efectividad por tipo ---');
    const fireVsGrassPoison = (0, typeEffectiveness_js_1.getTypeEffectiveness)(['fire'], ['grass', 'poison']);
    const waterVsFire = (0, typeEffectiveness_js_1.getTypeEffectiveness)(['water'], ['fire']);
    const electricVsGround = (0, typeEffectiveness_js_1.getTypeEffectiveness)(['electric'], ['ground']);
    console.log({
        fireVsGrassPoison, // 2 * 0.5 = 1
        waterVsFire, // 2
        electricVsGround, // 0
    });
    // Bonus 2: Torneo aleatorio con 8 Pokémon de la 1.ª generación
    console.log('\n--- Bonus 2: Torneo aleatorio Gen 1 (8 competidores) ---');
    const randomGen1Names = await (0, randomGen1_js_1.getRandomGen1PokemonNames)(8);
    console.log('Competidores seleccionados al azar:', randomGen1Names);
    service.clearCache();
    await tournament.runTournament(randomGen1Names);
}
async function main() {
    try {
        // Experimento 1: Secuencial vs. Concurrente
        console.log('=== EXPERIMENTO 1: SECUENCIAL VS. CONCURRENTE ===');
        const sampleIds = [1, 4, 7, 25];
        console.time('Carga secuencial');
        for (const id of sampleIds) {
            await (0, fetcher_js_1.fetchPokemon)(id);
        }
        console.timeEnd('Carga secuencial');
        console.time('Carga concurrente');
        await (0, fetcher_js_1.fetchMultiplePokemon)(sampleIds);
        console.timeEnd('Carga concurrente');
        // Experimento 2: Deduplicación concurrente y normalización de claves en caché
        console.log('\n=== EXPERIMENTO 2: DEDUPLICACIÓN Y CACHÉ ===');
        const service = new pokemonService_js_1.PokemonService();
        // [1, 25, 1, 4, 25] debe generar 3 fetches y 2 cache hits
        await service.getBatch([1, 25, 1, 4, 25]);
        // Como 25 ya fue resuelto, 'Pikachu' también debe dar cache hit
        await service.getPokemon('Pikachu');
        console.log('Estadísticas tras Experimento 2:', service.getCacheStats());
        // Experimento 3: Torneo completo resiliente (con un ID inválido incluido)
        console.log('\n=== EXPERIMENTO 3: TORNEO 1 (CACHÉ PARCIAL) ===');
        const simulator = new battleSimulator_js_1.BattleSimulator();
        const tournament = new tournament_js_1.Tournament(service, simulator);
        const pokemonIdsWithInvalid = [
            1,
            4,
            7,
            25,
            'no-existe-99999',
            6,
            9,
            94,
            130,
        ];
        console.time('Torneo 1 (caché fría/parcial)');
        const champion1 = await tournament.runTournament(pokemonIdsWithInvalid);
        console.timeEnd('Torneo 1 (caché fría/parcial)');
        console.log('\n📊 Estadísticas del campeón:', champion1);
        console.log('Estadísticas de caché tras Torneo 1:', service.getCacheStats());
        // Experimento 4: Segundo torneo con caché caliente
        console.log('\n=== EXPERIMENTO 4: TORNEO 2 (CACHÉ CALIENTE) ===');
        const validIds = [1, 4, 7, 25, 6, 9, 94, 130];
        console.time('Torneo 2 (caché caliente)');
        await tournament.runTournament(validIds);
        console.timeEnd('Torneo 2 (caché caliente)');
        console.log('Estadísticas finales de caché:', service.getCacheStats());
        // Pruebas de los 4 Bonus
        await runBonusTests(service, tournament);
        // Torneo interactivo de 8 entrenadores (7 icónicos + Tú)
        await (0, trainerTournament_js_1.runInteractiveTrainerTournament)(service, simulator);
    }
    catch (error) {
        console.error('Error en la ejecución:', error);
    }
}
main();
