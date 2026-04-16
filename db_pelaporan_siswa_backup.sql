-- --------------------------------------------------------
-- Host:                         127.0.0.1
-- Versi server:                 8.4.3 - MySQL Community Server - GPL
-- OS Server:                    Win64
-- HeidiSQL Versi:               12.8.0.6908
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;


-- Membuang struktur basisdata untuk db_pelaporan_siswa
CREATE DATABASE IF NOT EXISTS `db_pelaporan_siswa` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `db_pelaporan_siswa`;

-- membuang struktur untuk table db_pelaporan_siswa.kategori
DROP TABLE IF EXISTS `kategori`;
CREATE TABLE IF NOT EXISTS `kategori` (
  `idKategori` int NOT NULL AUTO_INCREMENT,
  `namaKategori` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`idKategori`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Membuang data untuk tabel db_pelaporan_siswa.kategori: ~6 rows (lebih kurang)
INSERT INTO `kategori` (`idKategori`, `namaKategori`) VALUES
	(1, 'Pelanggaran Tata Tertib'),
	(2, 'Kekerasan Verbal/Fisik'),
	(3, 'Kerusakan Fasilitas'),
	(4, 'Akademik'),
	(5, 'Administrasi'),
	(6, 'Lainnya');

-- membuang struktur untuk table db_pelaporan_siswa.komentar
DROP TABLE IF EXISTS `komentar`;
CREATE TABLE IF NOT EXISTS `komentar` (
  `idKomentar` int NOT NULL AUTO_INCREMENT,
  `idLaporan` int NOT NULL,
  `idUser` int NOT NULL,
  `isiPesan` text NOT NULL,
  `tglKomentar` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`idKomentar`),
  KEY `idLaporan` (`idLaporan`),
  KEY `idUser` (`idUser`),
  CONSTRAINT `komentar_ibfk_1` FOREIGN KEY (`idLaporan`) REFERENCES `laporan` (`idLaporan`) ON DELETE CASCADE,
  CONSTRAINT `komentar_ibfk_2` FOREIGN KEY (`idUser`) REFERENCES `user` (`idUser`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Membuang data untuk tabel db_pelaporan_siswa.komentar: ~0 rows (lebih kurang)

-- membuang struktur untuk table db_pelaporan_siswa.laporan
DROP TABLE IF EXISTS `laporan`;
CREATE TABLE IF NOT EXISTS `laporan` (
  `idLaporan` int NOT NULL AUTO_INCREMENT,
  `idUser` int NOT NULL,
  `idKategori` int NOT NULL,
  `isiLaporan` text NOT NULL,
  `tglLaporan` datetime DEFAULT CURRENT_TIMESTAMP,
  `statusLaporan` varchar(50) DEFAULT 'Terkirim',
  PRIMARY KEY (`idLaporan`),
  KEY `idUser` (`idUser`),
  KEY `idKategori` (`idKategori`),
  CONSTRAINT `laporan_ibfk_1` FOREIGN KEY (`idUser`) REFERENCES `user` (`idUser`) ON DELETE CASCADE,
  CONSTRAINT `laporan_ibfk_2` FOREIGN KEY (`idKategori`) REFERENCES `kategori` (`idKategori`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Membuang data untuk tabel db_pelaporan_siswa.laporan: ~0 rows (lebih kurang)

-- membuang struktur untuk table db_pelaporan_siswa.user
DROP TABLE IF EXISTS `user`;
CREATE TABLE IF NOT EXISTS `user` (
  `idUser` int NOT NULL AUTO_INCREMENT,
  `namaLengkap` varchar(100) DEFAULT NULL,
  `userPassword` varchar(100) DEFAULT NULL,
  `role` varchar(20) DEFAULT 'user',
  `jenisKelamin` varchar(20) DEFAULT NULL,
  PRIMARY KEY (`idUser`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Membuang data untuk tabel db_pelaporan_siswa.user: ~1 rows (lebih kurang)
INSERT INTO `user` (`idUser`, `namaLengkap`, `userPassword`, `role`, `jenisKelamin`) VALUES
	(1, 'guruhebat', 'guru#123', 'admin', 'Laki-laki');

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
