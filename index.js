// ====================================================
// API Nusantara Flix - dibuat oleh Valentino
// ====================================================

const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path'); // 🔹 Tambahan penting untuk akses folder public
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Konfigurasi koneksi database
const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '', // isi jika MySQL kamu pakai password
  database: 'nusantara_flix'
}).promise();

app.use(cors());
app.use(express.json());

// 🔹 Tambahkan middleware untuk melayani file static (frontend HTML)
app.use(express.static(path.join(__dirname, 'public')));

// ====================================================
// GET Semua Data Media
// ====================================================
app.get('/media', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM media ORDER BY id_media ASC');
    res.status(200).json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Kesalahan Server' });
  }
});

// ====================================================
// PUT /media/:id_media -> Update data media
// ====================================================
app.put('/media/:id_media', async (req, res) => {
  const { id_media } = req.params;
  const { judul, tahun_rilis, genre, updated_by } = req.body;

  if (!judul || !tahun_rilis || !genre || !updated_by) {
    return res.status(400).json({ message: 'Data tidak lengkap' });
  }

  try {
    const sql = `
      UPDATE media 
      SET judul = ?, tahun_rilis = ?, genre = ?, updated_by = ?, tanggal_perbarui = NOW()
      WHERE id_media = ?
    `;
    const [result] = await db.query(sql, [judul, tahun_rilis, genre, updated_by, id_media]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Media tidak ditemukan' });
    }

    res.status(200).json({ message: 'Data media berhasil diperbarui' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
});

// ====================================================
// Route Halaman Utama
// ====================================================
app.get('/', (req, res) => {
  // 🔹 Ini akan otomatis menampilkan index.html dari folder public
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ====================================================
// Jalankan Server
// ====================================================
app.listen(port, () => {
  console.log(`✅ Server Nusantara Flix berjalan di http://localhost:${port}`);
});
