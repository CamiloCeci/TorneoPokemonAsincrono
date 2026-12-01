// [COMPAÑERO 1 - BONUS 3.1] Función genérica de reintentos con backoff exponencial
import { sleep } from '../fetcher.js';

export async function retry<T>(
  fn: () => Promise<T>,
  maxAttempts: number = 3,
  shouldRetry?: (error: unknown) => boolean
): Promise<T> {
  const safeMaxAttempts = Math.max(1, maxAttempts);

  for (let attempt = 1; ; attempt++) {
    try {
      return await fn();
    } catch (error) {
      const canRetry = shouldRetry ? shouldRetry(error) : true;

      if (!canRetry || attempt >= safeMaxAttempts) {
        throw error;
      }

      const delay = 300 * 2 ** (attempt - 1);
      console.warn(
        `🔁 Reintento ${attempt}/${safeMaxAttempts - 1} en ${delay}ms`
      );
      await sleep(delay);
    }
  }
}