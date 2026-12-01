// [COMPAÑERO 2 - BONUS 3.2] Multiplicadores de efectividad entre tipos de Pokémon

// TODO:
// 1. Definir una tabla de efectividad por tipo atacante -> tipo defensor -> multiplicador
//    (ej. fire -> grass: 2, fire -> water: 0.5, water -> fire: 2, water -> grass: 0.5,
//     grass -> water: 2, grass -> fire: 0.5, electric -> water: 2, etc.).
// 2. Calcular el multiplicador total cuando el defensor tiene uno o más tipos (defender.types).
export function getTypeEffectiveness(
  attackerTypes: string[],
  defenderTypes: string[]
): number {
  throw new Error('TODO: Implementar getTypeEffectiveness');
}