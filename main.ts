import { fetchPokemon, fetchMultiplePokemon } from './pokemonApi.js';
import { PokemonService } from './pokemonService.js';
import { BattleSimulator } from './battleSimulator.js';
import { Tournament } from './tournament.js';
import { runRandomGen1Tournament } from './bonus/randomGen1.js';

async function main() {
  try {
    // Experimento 1: Secuencial vs. Concurrente
    console.log('=== EXPERIMENTO 1: SECUENCIAL VS. CONCURRENTE ===');
    const sampleIds = [1, 4, 7, 25];

    console.time('Carga secuencial');
    for (const id of sampleIds) {
      await fetchPokemon(id);
    }
    console.timeEnd('Carga secuencial');

    console.time('Carga concurrente');
    await fetchMultiplePokemon(sampleIds);
    console.timeEnd('Carga concurrente');

    // Experimento 2: Deduplicación concurrente y normalización de claves en caché
    console.log('\n=== EXPERIMENTO 2: DEDUPLICACIÓN Y CACHÉ ===');
    const service = new PokemonService();

    // [1, 25, 1, 4, 25] debe generar exactamente 3 fetches y 2 cache hits
    await service.getBatch([1, 25, 1, 4, 25]);
    // Como 25 ya fue resuelto, 'Pikachu' también debe dar cache hit
    await service.getPokemon('Pikachu');
    console.log('Estadísticas tras Experimento 2:', service.getCacheStats());

    // Experimento 3: Torneo completo resiliente (con un ID inválido incluido)
    console.log('\n=== EXPERIMENTO 3: TORNEO 1 (CACHÉ PARCIAL) ===');
    const simulator = new BattleSimulator();
    const tournament = new Tournament(service, simulator);

    const pokemonIdsWithInvalid: (string | number)[] = [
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
    const validIds: (string | number)[] = [1, 4, 7, 25, 6, 9, 94, 130];

    console.time('Torneo 2 (caché caliente)');
    await tournament.runTournament(validIds);
    console.timeEnd('Torneo 2 (caché caliente)');

    console.log('Estadísticas finales de caché:', service.getCacheStats());

    // Bonus 2: Torneo aleatorio de la Primera Generación
    console.log('\n=== BONUS 2: TORNEO ALEATORIO GEN 1 ===');
    await runRandomGen1Tournament(tournament, 8);
    console.log('Estadísticas de caché tras Bonus 2:', service.getCacheStats());
  } catch (error) {
    console.error('Error en la ejecución:', error);
  }
}

main();