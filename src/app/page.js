// File: src/app/page.js
// (Server Component)

import { dbQuery } from '@/lib/db';
import PortfolioContent from './portfolio-content';

// Fungsi khusus untuk mengambil dan menyusun data skills
async function getSkillsData() {
  // 1. Query JOIN untuk menggabungkan kategori dan item
  const sql = `
    SELECT 
      k.nama_kategori, 
      i.nama_skill 
    FROM skill_kategori k
    JOIN skill_items i ON k.id = i.kategori_id
    ORDER BY k.id ASC, i.id ASC
  `;

  const rows = await dbQuery(sql);

  // 2. Logic Grouping (Javascript)
  // Mengubah data "flat" dari SQL menjadi struktur nested/bersarang
  const groupedSkills = rows.reduce((acc, row) => {
    // Cek apakah kategori ini sudah ada di list sementara (acc)
    let kategori = acc.find(k => k.nama_kategori === row.nama_kategori);

    if (!kategori) {
      // Jika belum ada, buat objek kategori baru
      kategori = {
        nama_kategori: row.nama_kategori,
        skill_items: [] 
      };
      acc.push(kategori);
    }

    // Masukkan skill ke dalam kategori tersebut
    if (row.nama_skill) {
      kategori.skill_items.push({ nama_skill: row.nama_skill });
    }

    return acc;
  }, []);

  return groupedSkills;
}

// Fungsi utama ambil semua data
async function getAllData() {
  // Fetch data secara parallel agar lebih cepat (optional, tapi best practice)
  // Note: dbQuery biodata pakai LIMIT 1 karena cuma butuh 1 baris
  const biodataPromise = dbQuery('SELECT * FROM biodata LIMIT 1');
  const pendidikanPromise = dbQuery('SELECT * FROM pendidikan ORDER BY tahun_selesai DESC');
  const pengalamanPromise = dbQuery('SELECT * FROM pengalaman ORDER BY tanggal_selesai DESC');
  const skillsPromise = getSkillsData(); // Panggil fungsi skills di atas

  const [biodataResult, pendidikanResult, pengalamanResult, skillsResult] = await Promise.all([
    biodataPromise,
    pendidikanPromise,
    pengalamanPromise,
    skillsPromise
  ]);

  return {
    biodata: biodataResult[0], // Ambil object pertama dari array
    pendidikan: pendidikanResult,
    pengalaman: pengalamanResult,
    skills: skillsResult, // Key ini harus bernama 'skills' agar sesuai dengan props di PortfolioContent
  };
}

// Halaman Utama
export default async function HomePage() {
  const data = await getAllData();

  if (!data.biodata) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Data Biodata Belum Diisi.</h1>
          <p className="text-gray-600 mt-2">Silakan isi tabel biodata di database.</p>
        </div>
      </main>
    );
  }

  // Data dari server dilempar ke komponen klien
  return <PortfolioContent data={data} />;
}