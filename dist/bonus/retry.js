"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.retry = retry;
// [COMPAÑERO 1 - BONUS 3.1] Función genérica de reintentos con backoff exponencial
const fetcher_js_1 = require("../fetcher.js");
async function retry(fn, maxAttempts = 3, shouldRetry) {
    const safeMaxAttempts = Math.max(1, maxAttempts);
    for (let attempt = 1;; attempt++) {
        try {
            return await fn();
        }
        catch (error) {
            const canRetry = shouldRetry ? shouldRetry(error) : true;
            if (!canRetry || attempt >= safeMaxAttempts) {
                throw error;
            }
            const delay = 300 * 2 ** (attempt - 1);
            console.warn(`🔁 Reintento ${attempt}/${safeMaxAttempts - 1} en ${delay}ms`);
            await (0, fetcher_js_1.sleep)(delay);
        }
    }
}
