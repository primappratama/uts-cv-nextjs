import { dbQuery } from './db'; // Pastikan path import sesuai lokasi file db.js kamu

export async function getSkills() {
  // 1. Ambil data mentah (flat data) dari hasil JOIN kedua tabel
  const sql = `
    SELECT 
      k.nama_kategori, 
      i.nama_skill 
    FROM skill_kategori k
    JOIN skill_items i ON k.id = i.kategori_id
    ORDER BY k.id ASC, i.id ASC
  `;

  const rows = await dbQuery(sql);

  // 2. Kelompokkan data menggunakan JavaScript
  // Kita ubah dari format baris database menjadi format object yang dibutuhkan React
  const groupedSkills = rows.reduce((acc, row) => {
    // Cari apakah kategori ini sudah ada di accumulator
    let kategori = acc.find(k => k.nama_kategori === row.nama_kategori);

    if (!kategori) {
      // Jika belum ada, buat kategori baru
      kategori = {
        nama_kategori: row.nama_kategori,
        skill_items: [] // Siapkan array kosong untuk item skill
      };
      acc.push(kategori);
    }

    // Masukkan skill ke dalam array skill_items kategori tersebut
    if (row.nama_skill) {
      kategori.skill_items.push({ nama_skill: row.nama_skill });
    }

    return acc;
  }, []);

  return groupedSkills;
}