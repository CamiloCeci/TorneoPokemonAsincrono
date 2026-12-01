// [COMPAÑERO 1 - BONUS 1] Timeout limpio sin fuga de temporizador

export function fetchWithTimeout<T>(
  promise: Promise<T>,
  timeout: number = 5000
): Promise<T> {
  let timerId: ReturnType<typeof setTimeout> | undefined;

  const timeoutPromise = new Promise<T>((_, reject) => {
    timerId = setTimeout(() => {
      reject(new Error(`Timeout después de ${timeout}ms`));
    }, timeout);
  });

  return Promise.race([promise, timeoutPromise]).finally(() => {
    if (timerId !== undefined) {
      clearTimeout(timerId);
    }
  });
}