"use strict";
// [COMPAÑERO 1 - BONUS 1] Timeout limpio sin fuga de temporizador
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchWithTimeout = fetchWithTimeout;
function fetchWithTimeout(promise, timeout = 5000) {
    let timerId;
    const timeoutPromise = new Promise((_, reject) => {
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
