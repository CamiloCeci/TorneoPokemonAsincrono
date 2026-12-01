// [COMPAÑERO 2 - BONUS 2] Obtención de 8 Pokémon aleatorios sin repetir de la 1.ª generación

export interface Gen1ListResponse {
  results: Array<{
    name: string;
    url: string;
  }>;
}

// TODO:
// 1. Consultar https://pokeapi.co/api/v2/pokemon?limit=151 con fetch() y validar response.ok.
// 2. Seleccionar `count` (por defecto 8) nombres al azar sin repetir.
// 3. Retornar el arreglo de nombres seleccionados.
export async function getRandomGen1PokemonNames(
  count: number = 8
): Promise<string[]> {
  throw new Error('TODO: Implementar getRandomGen1PokemonNames');
}