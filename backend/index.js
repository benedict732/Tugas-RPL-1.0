const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "db_pelaporan_siswa",
});

db.connect((err) => {
  if (err) return console.error("Koneksi Database Gagal: " + err.stack);
  console.log("Database Connected!");
});

// --- AUTH ---
app.post("/api/register", (req, res) => {
  const { namaLengkap, userPassword, role, jenisKelamin } = req.body;
  const query =
    "INSERT INTO user (namaLengkap, userPassword, role, jenisKelamin) VALUES (?, ?, ?, ?)";
  db.query(query, [namaLengkap, userPassword, role, jenisKelamin], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: "Registrasi Berhasil" });
  });
});

app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  const query = "SELECT * FROM user WHERE namaLengkap = ? AND userPassword = ?";
  db.query(query, [username, password], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length > 0) {
      res.json({ message: "Login Berhasil", user: result[0] });
    } else {
      res.status(401).json({ message: "Nama atau Password Salah!" });
    }
  });
});

// --- LAPORAN ---
app.post("/api/laporan", (req, res) => {
  const { idUser, idKategori, isiLaporan } = req.body;
  const query =
    "INSERT INTO laporan (idUser, idKategori, isiLaporan) VALUES (?, ?, ?)";
  db.query(query, [idUser, idKategori, isiLaporan], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: "Laporan Berhasil Terkirim" });
  });
});

app.get("/api/laporan/user/:idUser", (req, res) => {
  const query = `SELECT l.*, k.namaKategori FROM laporan l 
                 JOIN kategori k ON l.idKategori = k.idKategori 
                 WHERE l.idUser = ? ORDER BY l.tglLaporan DESC`;
  db.query(query, [req.params.idUser], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

app.get("/api/laporan-all", (req, res) => {
  const query = `SELECT l.*, u.namaLengkap, k.namaKategori FROM laporan l 
                 JOIN user u ON l.idUser = u.idUser 
                 JOIN kategori k ON l.idKategori = k.idKategori ORDER BY l.tglLaporan DESC`;
  db.query(query, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

app.get("/api/laporan/detail/:id", (req, res) => {
  const query = `SELECT l.*, k.namaKategori, u.namaLengkap FROM laporan l 
                   JOIN kategori k ON l.idKategori = k.idKategori 
                   JOIN user u ON l.idUser = u.idUser WHERE l.idLaporan = ?`;
  db.query(query, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result[0]);
  });
});

app.put("/api/laporan/status/:id", (req, res) => {
  const { status } = req.body;
  db.query(
    "UPDATE laporan SET statusLaporan = ? WHERE idLaporan = ?",
    [status, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Status Diperbarui" });
    },
  );
});

// --- KOMENTAR (CHAT) ---
app.get("/api/komentar/:idLaporan", (req, res) => {
  const query = `SELECT k.*, u.namaLengkap, u.role FROM komentar k 
                 JOIN user u ON k.idUser = u.idUser WHERE k.idLaporan = ? ORDER BY k.tglKomentar ASC`;
  db.query(query, [req.params.idLaporan], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

app.post("/api/komentar", (req, res) => {
  const { idLaporan, idUser, isiKomentar } = req.body; // Terima 'isiKomentar' dari Frontend
  const query =
    "INSERT INTO komentar (idLaporan, idUser, isiPesan) VALUES (?, ?, ?)";
  db.query(query, [idLaporan, idUser, isiKomentar], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: "Komentar Terkirim" });
  });
});

app.get("/api/kategori", (req, res) => {
  db.query("SELECT * FROM kategori", (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

app.listen(8080, () => console.log("Server running on port 8080"));
