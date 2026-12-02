"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Comparator = void 0;
exports.getProperty = getProperty;
exports.comparePokemonByStat = comparePokemonByStat;
class Comparator {
    compareFunction;
    constructor(compareFunction) {
        this.compareFunction = compareFunction;
    }
    max(a, b) {
        return this.compareFunction(a, b) > 0 ? a : b;
    }
    min(a, b) {
        return this.compareFunction(a, b) < 0 ? a : b;
    }
    sort(items) {
        return [...items].sort(this.compareFunction);
    }
}
exports.Comparator = Comparator;
function getProperty(obj, key) {
    return obj[key];
}
function comparePokemonByStat(stat) {
    return (a, b) => {
        return getProperty(a, stat) - getProperty(b, stat);
    };
}
