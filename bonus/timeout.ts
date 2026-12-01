// [COMPAÑERO 1 - BONUS 1] Timeout limpio sin fuga de temporizador

// TODO:
// 1. Crear un temporizador con setTimeout que rechace con Error("Timeout después de " + timeout + "ms").
// 2. Ejecutar Promise.race([promise, timeoutPromise]).
// 3. En .finally(), limpiar timerId con clearTimeout(timerId) si está definido.
export function fetchWithTimeout<T>(
  promise: Promise<T>,
  timeout: number = 5000
): Promise<T> {
  throw new Error('TODO: Implementar fetchWithTimeout');
}