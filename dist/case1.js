const fruits = [
    { fruitId: 1, fruitName: 'Apel', fruitType: 'IMPORT', stock: 10 },
    { fruitId: 2, fruitName: 'Kurma', fruitType: 'IMPORT', stock: 20 },
    { fruitId: 3, fruitName: 'apel', fruitType: 'IMPORT', stock: 50 },
    { fruitId: 4, fruitName: 'Manggis', fruitType: 'LOCAL', stock: 100 },
    { fruitId: 5, fruitName: 'Jeruk Bali', fruitType: 'LOCAL', stock: 10 },
    { fruitId: 5, fruitName: 'KURMA', fruitType: 'IMPORT', stock: 20 },
    { fruitId: 5, fruitName: 'Salak', fruitType: 'LOCAL', stock: 150 },
];
n;
// ─────────────────────────────────────────────────────────────────────────────
// Soal 1: Buah apa saja yang dimiliki Andi? (fruitName, unik, case-insensitive)
// ─────────────────────────────────────────────────────────────────────────────
function getUniqueFruitNames(fruits) {
    const seen = new Set();
    const result = [];
    for (const fruit of fruits) {
        const normalized = fruit.fruitName.toLowerCase();
        if (!seen.has(normalized)) {
            seen.add(normalized);
            // Gunakan nama pertama yang ditemukan sebagai representasi
            result.push(fruit.fruitName);
        }
    }
    return result;
}
// ─────────────────────────────────────────────────────────────────────────────
// Soal 2: Berapa jumlah wadah? Dan buah apa saja di masing-masing wadah?
// (Wadah dikelompokkan berdasarkan fruitType, buah unik per wadah)
// ─────────────────────────────────────────────────────────────────────────────
function groupByType(fruits) {
    const containers = {};
    for (const fruit of fruits) {
        if (!containers[fruit.fruitType]) {
            containers[fruit.fruitType] = new Set();
        }
        containers[fruit.fruitType].add(fruit.fruitName.toLowerCase());
    }
    // Konversi Set → array nama asli (ambil nama pertama yang cocok)
    const result = {};
    for (const type in containers) {
        result[type] = [...containers[type]].map((normalized) => {
            const found = fruits.find((f) => f.fruitName.toLowerCase() === normalized && f.fruitType === type);
            return found.fruitName;
        });
    }
    return result;
}
// ─────────────────────────────────────────────────────────────────────────────
// Soal 3: Total stock buah di masing-masing wadah
// (Semua baris dijumlahkan per fruitType, termasuk duplikat nama)
// ─────────────────────────────────────────────────────────────────────────────
function totalStockPerType(fruits) {
    const totals = {};
    for (const fruit of fruits) {
        totals[fruit.fruitType] = (totals[fruit.fruitType] ?? 0) + fruit.stock;
    }
    return totals;
}
// ─────────────────────────────────────────────────────────────────────────────
// Soal 4: Komentar terkait kasus di atas
// ─────────────────────────────────────────────────────────────────────────────
function getDataComments() {
    return [
        '1. fruitId tidak unik: fruitId 5 digunakan oleh tiga buah berbeda (Jeruk Bali, KURMA, Salak).',
        '2. fruitName tidak konsisten (case): "Apel", "apel" dan "Kurma", "KURMA" merujuk buah yang sama tetapi ditulis berbeda.',
        '3. Akibat duplikasi nama (case-insensitive), data buah unik sebenarnya hanya 5 jenis: Apel, Kurma, Manggis, Jeruk Bali, Salak.',
        '4. Disarankan menormalkan fruitName (misalnya Title Case) dan memastikan fruitId selalu unik agar data lebih konsisten.',
    ];
}
// ─────────────────────────────────────────────────────────────────────────────
// Main – tampilkan semua jawaban
// ─────────────────────────────────────────────────────────────────────────────
console.log('=== CASE 1 ===\n');
// Jawaban Soal 1
const uniqueFruits = getUniqueFruitNames(fruits);
console.log('Soal 1 – Buah yang dimiliki Andi (unik, case-insensitive):');
console.log(uniqueFruits);
console.log();
// Jawaban Soal 2
const containers = groupByType(fruits);
const jumlahWadah = Object.keys(containers).length;
console.log(`Soal 2 – Jumlah wadah: ${jumlahWadah}`);
for (const [type, names] of Object.entries(containers)) {
    console.log(`  Wadah "${type}":`, names);
}
console.log();
// Jawaban Soal 3
const stockPerType = totalStockPerType(fruits);
console.log('Soal 3 – Total stock per wadah:');
for (const [type, total] of Object.entries(stockPerType)) {
    console.log(`  Wadah "${type}": ${total}`);
}
console.log();
// Jawaban Soal 4
const comments = getDataComments();
console.log('Soal 4 – Komentar terhadap data:');
comments.forEach((c) => console.log(' ', c));
