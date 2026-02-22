"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const fruits_1 = require("./fruits");
// Soal 1: Buah apa saja yang dimiliki Andi? (unik, case-insensitive)
function getUniqueFruitNames(fruits) {
    const seen = new Set();
    const result = [];
    for (const fruit of fruits) {
        const normalized = fruit.fruitName.toLowerCase();
        if (!seen.has(normalized)) {
            seen.add(normalized);
            result.push(fruit.fruitName);
        }
    }
    return result;
}
const uniqueFruits = getUniqueFruitNames(fruits_1.fruits);
console.log('Soal 1 – Buah yang dimiliki Andi:');
console.log(uniqueFruits);
