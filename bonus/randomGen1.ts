// [COMPAÑERO 2 - BONUS 2] Obtención de 8 Pokémon aleatorios sin repetir de la 1.ª generación

export interface Gen1ListResponse {
  results: Array<{
    name: string;
    url: string;
  }>;
}

export async function getRandomGen1PokemonNames(
  count: number = 8
): Promise<string[]> {
  const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151');

  if (!response.ok) {
    throw new Error(
      `Error HTTP ${response.status} al obtener la lista de Pokémon de Gen 1`
    );
  }

  const data = (await response.json()) as Gen1ListResponse;
  const pool = data.results.map((item) => item.name);

  if (count > pool.length) {
    throw new Error(
      `No se pueden seleccionar ${count} Pokémon únicos de un total de ${pool.length}`
    );
  }

  // Mezcla Fisher-Yates para garantizar selección aleatoria sin repetidos
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  return pool.slice(0, count);
}