import { fruits, IFruit } from './fruits';

// Soal 3: Berapa total stock buah di masing-masing wadah?
function totalStockPerType(fruits: IFruit[]): Record<string, number> {
  const totals: Record<string, number> = {};

  for (const fruit of fruits) {
    totals[fruit.fruitType] = (totals[fruit.fruitType] ?? 0) + fruit.stock;
  }

  return totals;
}

const stockPerType = totalStockPerType(fruits);

console.log('Soal 3 – Total stock per wadah:');
for (const [type, total] of Object.entries(stockPerType)) {
  console.log(`  Wadah "${type}": ${total}`);
}
