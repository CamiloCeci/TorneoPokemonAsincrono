import { Pokemon } from '../types.js';
import { Tournament } from '../tournament.js';

interface PokemonListResponse {
  results: Array<{
    name: string;
    url: string;
  }>;
}

export async function getRandomGen1Names(count: number = 8): Promise<string[]> {
  const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151');

  if (!response.ok) {
    throw new Error(`Error HTTP ${response.status} al obtener la lista de Gen 1`);
  }

  const data = (await response.json()) as PokemonListResponse;
  const names = data.results.map((entry) => entry.name);

  if (count > names.length) {
    throw new Error(`Se solicitaron ${count} Pokémon, pero solo hay ${names.length} disponibles.`);
  }

  // Mezcla aleatoria (Fisher-Yates) para garantizar selección sin repetidos
  for (let i = names.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [names[i], names[j]] = [names[j], names[i]];
  }

  return names.slice(0, count);
}

export async function runRandomGen1Tournament(
  tournament: Tournament,
  count: number = 8
): Promise<Pokemon> {
  console.log(`\n🎲 Seleccionando ${count} Pokémon aleatorios de la Primera Generación...`);
  const randomNames = await getRandomGen1Names(count);
  console.log(`🎯 Participantes sorteados: ${randomNames.join(', ')}\n`);

  return tournament.runTournament(randomNames);
}