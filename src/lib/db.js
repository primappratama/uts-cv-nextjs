// File: src/lib/db.js
import mysql from 'mysql2/promise';

export async function dbQuery(sql, values = []) {
  // 1. Buat koneksi baru setiap ada request
  // Kita baca info dari file .env.local
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  try {
    // 2. Lakukan query (dengan values jika ada, untuk keamanan)
    const [results] = await connection.execute(sql, values);

    // 3. Tutup koneksi
    await connection.end();

    // 4. Kembalikan hasilnya
    return results;
  } catch (error) {
    // Jika ada error, tampilkan di konsol server dan tutup koneksi
    console.error("Database Query Error:", error);
    await connection.end();
    // Lemparkan error agar bisa ditangani di halaman
    throw new Error("Gagal mengambil data dari database.");
  }
}