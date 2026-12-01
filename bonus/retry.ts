// [COMPAÑERO 1 - BONUS 3.1] Función genérica de reintentos con backoff exponencial
import { sleep } from '../fetcher.js';

// TODO:
// 1. Ejecutar fn() en un bucle de intentos (1..maxAttempts) con try / catch.
// 2. Permitir recibir un predicado opcional shouldRetry?: (error: unknown) => boolean
//    (por defecto reintenta si no se indica lo contrario; útil para no reintentar PokemonNotFoundError).
// 3. Si no debe reintentarse o attempt >= maxAttempts, relanzar el error.
// 4. Esperar 300 * 2 ** (attempt - 1) ms con sleep() e imprimir "🔁 Reintento ...".
export async function retry<T>(
  fn: () => Promise<T>,
  maxAttempts: number = 3,
  shouldRetry?: (error: unknown) => boolean
): Promise<T> {
  throw new Error('TODO: Implementar retry');
}