"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const fruits_1 = require("./fruits");
// Soal 3: Berapa total stock buah di masing-masing wadah?
function totalStockPerType(fruits) {
    const totals = {};
    for (const fruit of fruits) {
        totals[fruit.fruitType] = (totals[fruit.fruitType] ?? 0) + fruit.stock;
    }
    return totals;
}
const stockPerType = totalStockPerType(fruits_1.fruits);
console.log('Soal 3 – Total stock per wadah:');
for (const [type, total] of Object.entries(stockPerType)) {
    console.log(`  Wadah "${type}": ${total}`);
}
