import { fruits, IFruit } from './fruits';

function groupByType(fruits: IFruit[]): Record<string, string[]> {
  const containers: Record<string, Set<string>> = {};

  for (const fruit of fruits) {
    if (!containers[fruit.fruitType]) {
      containers[fruit.fruitType] = new Set();
    }
    containers[fruit.fruitType].add(fruit.fruitName.toLowerCase());
  }

  const result: Record<string, string[]> = {};
  for (const type in containers) {
    result[type] = [...containers[type]].map((normalized) => {
      const found = fruits.find(
        (f) => f.fruitName.toLowerCase() === normalized && f.fruitType === type
      );
      return found!.fruitName;
    });
  }

  return result;
}

const containers = groupByType(fruits);
const jumlahWadah = Object.keys(containers).length;

console.log(`Soal 2 – Jumlah wadah: ${jumlahWadah}`);
for (const [type, names] of Object.entries(containers)) {
  console.log(`  Wadah "${type}":`, names);
}
