// Soal 4: Komentar terkait kasus data buah di atas
const komentar = [
    '1. fruitId tidak unik: fruitId 5 digunakan oleh tiga buah berbeda (Jeruk Bali, KURMA, Salak).',
    '2. fruitName tidak konsisten (case): "Apel"/"apel" dan "Kurma"/"KURMA" merujuk buah yang sama.',
    '3. Akibat duplikasi nama, buah unik sebenarnya hanya 5 jenis: Apel, Kurma, Manggis, Jeruk Bali, Salak.',
    '4. Disarankan menormalkan fruitName (Title Case) dan memastikan fruitId selalu unik.',
];
console.log('Soal 4 – Komentar terhadap data:');
komentar.forEach((k) => console.log(' ', k));
