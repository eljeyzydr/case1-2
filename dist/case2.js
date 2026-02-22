const comments = [
    {
        commentId: 1,
        commentContent: 'Hai',
        replies: [
            {
                commentId: 11,
                commentContent: 'Hai juga',
                replies: [
                    { commentId: 111, commentContent: 'Haai juga hai jugaa' },
                    { commentId: 112, commentContent: 'Haai juga hai jugaa' },
                ],
            },
            {
                commentId: 12,
                commentContent: 'Hai juga',
                replies: [
                    { commentId: 121, commentContent: 'Haai juga hai jugaa' },
                ],
            },
        ],
    },
    {
        commentId: 2,
        commentContent: 'Halooo',
    },
];
// ─────────────────────────────────────────────────────────────────────────────
// Fungsi rekursif: hitung total komentar termasuk semua balasan bertingkat
// ─────────────────────────────────────────────────────────────────────────────
function countComments(comments) {
    let total = 0;
    for (const comment of comments) {
        total += 1; // hitung komentar ini
        if (comment.replies && comment.replies.length > 0) {
            total += countComments(comment.replies); // hitung balasan secara rekursif
        }
    }
    return total;
}
// ─────────────────────────────────────────────────────────────────────────────
// Main
// ─────────────────────────────────────────────────────────────────────────────
console.log('=== CASE 2 ===\n');
const total = countComments(comments);
console.log(`Total komentar (termasuk semua balasan): ${total}`);
// Output yang diharapkan: 7
