"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const fruits_1 = require("./fruits");
// Soal 2: Berapa jumlah wadah? Dan buah apa saja di masing-masing wadah?
function groupByType(fruits) {
    const containers = {};
    for (const fruit of fruits) {
        if (!containers[fruit.fruitType]) {
            containers[fruit.fruitType] = new Set();
        }
        containers[fruit.fruitType].add(fruit.fruitName.toLowerCase());
    }
    const result = {};
    for (const type in containers) {
        result[type] = [...containers[type]].map((normalized) => {
            const found = fruits.find((f) => f.fruitName.toLowerCase() === normalized && f.fruitType === type);
            return found.fruitName;
        });
    }
    return result;
}
const containers = groupByType(fruits_1.fruits);
const jumlahWadah = Object.keys(containers).length;
console.log(`Soal 2 – Jumlah wadah: ${jumlahWadah}`);
for (const [type, names] of Object.entries(containers)) {
    console.log(`  Wadah "${type}":`, names);
}
