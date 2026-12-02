"use strict";
// [COMPAÑERO 2 - BONUS 3.2] Multiplicadores de efectividad entre tipos de Pokémon
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTypeEffectiveness = getTypeEffectiveness;
const TYPE_CHART = {
    normal: {
        rock: 0.5,
        ghost: 0,
        steel: 0.5,
    },
    fire: {
        fire: 0.5,
        water: 0.5,
        grass: 2,
        ice: 2,
        bug: 2,
        rock: 0.5,
        dragon: 0.5,
        steel: 2,
    },
    water: {
        fire: 2,
        water: 0.5,
        grass: 0.5,
        ground: 2,
        rock: 2,
        dragon: 0.5,
    },
    electric: {
        water: 2,
        electric: 0.5,
        grass: 0.5,
        ground: 0,
        flying: 2,
        dragon: 0.5,
    },
    grass: {
        fire: 0.5,
        water: 2,
        grass: 0.5,
        poison: 0.5,
        ground: 2,
        flying: 0.5,
        bug: 0.5,
        rock: 2,
        dragon: 0.5,
        steel: 0.5,
    },
    ice: {
        fire: 0.5,
        water: 0.5,
        grass: 2,
        ice: 0.5,
        ground: 2,
        flying: 2,
        dragon: 2,
        steel: 0.5,
    },
    fighting: {
        normal: 2,
        ice: 2,
        poison: 0.5,
        flying: 0.5,
        psychic: 0.5,
        bug: 0.5,
        rock: 2,
        ghost: 0,
        dark: 2,
        steel: 2,
    },
    poison: {
        grass: 2,
        poison: 0.5,
        ground: 0.5,
        rock: 0.5,
        ghost: 0.5,
        steel: 0,
        fairy: 2,
    },
    ground: {
        fire: 2,
        electric: 2,
        grass: 0.5,
        poison: 2,
        flying: 0,
        bug: 0.5,
        rock: 2,
        steel: 2,
    },
    flying: {
        electric: 0.5,
        grass: 2,
        fighting: 2,
        bug: 2,
        rock: 0.5,
        steel: 0.5,
    },
    psychic: {
        fighting: 2,
        poison: 2,
        psychic: 0.5,
        dark: 0,
        steel: 0.5,
    },
    bug: {
        fire: 0.5,
        grass: 2,
        fighting: 0.5,
        poison: 0.5,
        flying: 0.5,
        psychic: 2,
        ghost: 0.5,
        dark: 2,
        steel: 0.5,
        fairy: 0.5,
    },
    rock: {
        fire: 2,
        ice: 2,
        fighting: 0.5,
        ground: 0.5,
        flying: 2,
        bug: 2,
        steel: 0.5,
    },
    ghost: {
        normal: 0,
        psychic: 2,
        ghost: 2,
        dark: 0.5,
    },
    dragon: {
        dragon: 2,
        steel: 0.5,
        fairy: 0,
    },
    dark: {
        fighting: 0.5,
        psychic: 2,
        ghost: 2,
        dark: 0.5,
        fairy: 0.5,
    },
    steel: {
        fire: 0.5,
        water: 0.5,
        electric: 0.5,
        ice: 2,
        rock: 2,
        steel: 0.5,
        fairy: 2,
    },
    fairy: {
        fire: 0.5,
        fighting: 2,
        poison: 0.5,
        dragon: 2,
        dark: 2,
        steel: 0.5,
    },
};
function getSingleMatchupMultiplier(attackerType, defenderType) {
    const atk = attackerType.trim().toLowerCase();
    const def = defenderType.trim().toLowerCase();
    return TYPE_CHART[atk]?.[def] ?? 1;
}
function getTypeEffectiveness(attackerTypes, defenderTypes) {
    if (attackerTypes.length === 0 || defenderTypes.length === 0) {
        return 1;
    }
    // Tomamos el mayor multiplicador entre los tipos del atacante y lo combinamos
    // multiplicando contra cada tipo del defensor (ej. 2 * 2 = 4x, o 2 * 0.5 = 1x).
    let bestAttackMultiplier = 0;
    for (const atkType of attackerTypes) {
        let combinedAgainstDefender = 1;
        for (const defType of defenderTypes) {
            combinedAgainstDefender *= getSingleMatchupMultiplier(atkType, defType);
        }
        if (combinedAgainstDefender > bestAttackMultiplier) {
            bestAttackMultiplier = combinedAgainstDefender;
        }
    }
    return bestAttackMultiplier;
}
