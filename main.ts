// [COMPAÑERO 2 - PARTE 5] Experimentos medidos con console.time()
import { BattleSimulator } from './battleSimulator.js';
import { fetchMultiplePokemon, fetchPokemon } from './fetcher.js';
import { PokemonService } from './pokemonService.js';
import { fetchWithTimeout } from './bonus/timeout.js';
import { retry } from './bonus/retry.js';
import { getTypeEffectiveness } from './bonus/typeEffectiveness.js';
import { getRandomGen1PokemonNames } from './bonus/randomGen1.js';
import { Tournament } from './tournament.js';

async function main() {
  try {
    // TODO: Experimento 1 - Medir carga secuencial vs. concurrente con sampleIds = [1, 4, 7, 25]
    console.log('=== EXPERIMENTO 1: SECUENCIAL VS. CONCURRENTE ===');

    // TODO: Experimento 2 - Probar service.getBatch([1, 25, 1, 4, 25]), service.getPokemon('Pikachu') y getCacheStats()
    console.log('\n=== EXPERIMENTO 2: DEDUPLICACIÓN Y CACHÉ ===');

    // TODO: Experimento 3 - Torneo 1 con pokemonIdsWithInvalid y medición de tiempo
    console.log('\n=== EXPERIMENTO 3: TORNEO 1 (CACHÉ PARCIAL) ===');

    // TODO: Experimento 4 - Torneo 2 con validIds (caché caliente) y medición de tiempo
    console.log('\n=== EXPERIMENTO 4: TORNEO 2 (CACHÉ CALIENTE) ===');
  } catch (error) {
    console.error('Error en la ejecución:', error);
  }
}

main();