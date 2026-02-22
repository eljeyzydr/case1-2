import { fruits, IFruit } from './fruits';
function getUniqueFruitNames(fruits: IFruit[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const fruit of fruits) {
    const normalized = fruit.fruitName.toLowerCase();
    if (!seen.has(normalized)) {
      seen.add(normalized);
      result.push(fruit.fruitName);
    }
  }

  return result;
}

const uniqueFruits = getUniqueFruitNames(fruits);
console.log('Soal 1 – Buah yang dimiliki Andi:');
console.log(uniqueFruits);
