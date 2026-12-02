# Torneo Pokémon Asíncrono (PokeAPI + TypeScript)

Proyecto desarrollado en TypeScript sobre Node.js para consultar datos de la [PokeAPI](https://pokeapi.co/), gestionar caché y peticiones concurrentes/resilientes, simular batallas por turnos y torneos eliminatorios, e incluir un torneo interactivo de entrenadores junto con funcionalidades bonus.

---

## Requisitos previos

* **Node.js** (se recomienda **Node.js 22.6+** o **24+** con soporte nativo para TypeScript) y **npm**.
* Conexión a internet para consultar la PokeAPI.

---

## Cómo ejecutarlo

1. Abre una terminal **Bash** (o **Git Bash** en Windows) y ubícate en la carpeta raíz del proyecto:
   ```bash
   cd ruta/a/TorneoPokemonAsincrono

2. Instala las dependencias del proyecto (incluyendo @types/node):
    npm install

3. Ejecuta el programa principal directamente con Node.js:
    node main.ts

## Módulos del proyecto

types.ts: Define las interfaces y tipos compartidos del dominio (Pokemon, BattleResult, etc.).

fetcher.ts: Funciones asíncronas para consultar la PokeAPI de forma individual (fetchPokemon) y concurrente (fetchMultiplePokemon).

cache.ts: Implementación genérica de caché (Cache<T>) con soporte para estadísticas de aciertos/fallos y limpieza.

pokemonService.ts: Servicio que integra caché, deduplicación de peticiones en vuelo y carga resiliente por lotes (getPokemon, getBatch, getBatchResilient).

comparator.ts: Clase genérica Comparator<T> y comparadores reutilizables por estadística (comparePokemonByStat).

battleSimulator.ts: Simulador de batallas por turnos (BattleSimulator) basado en velocidad, ataque, defensa y límite de rondas.

tournament.ts: Gestor de torneos eliminatorios (Tournament) con ranking previo, rondas, pases automáticos y proclamación del campeón.

main.ts: Orquesta los experimentos de rendimiento/resiliencia, las pruebas de los bonus y el torneo interactivo.

BONUSES:

bonus/timeout.ts: Wrapper fetchWithTimeout con limpieza segura de temporizadores.

bonus/retry.ts: Utilidad genérica retry<T> con reintentos y backoff exponencial.

bonus/typeEffectiveness.ts: Cálculo de multiplicadores de efectividad entre tipos (incluyendo tipos dobles e inmunidades 0x).

bonus/randomGen1.ts: Selección aleatoria sin repeticiones de Pokémon de la 1.ª generación (getRandomGen1PokemonNames).

EXTRA:

trainerTournament.ts: Modo interactivo de torneo de 8 entrenadores (7 personajes icónicos + Tú con un equipo aleatorio de 6 Pokémon). Permite elegir generación (1.ª o todas), rerollear equipo, salir en cualquier momento escribiendo salir, decidir si salir o seguir observando tras perder y ver la narración del bracket hasta la final.