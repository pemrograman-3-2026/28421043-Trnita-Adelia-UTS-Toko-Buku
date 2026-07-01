-- ============================================================
-- Schema Database: db_toko_buku
-- Untuk Laragon (MySQL/MariaDB) - Import lewat phpMyAdmin/HeidiSQL
-- Struktur ini sudah final, sinkron dengan prisma/schema.prisma
-- ============================================================

CREATE DATABASE IF NOT EXISTS `db_toko_buku`
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE `db_toko_buku`;

-- --------------------------------------------------------
-- Tabel: users
-- --------------------------------------------------------
CREATE TABLE `users` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(191) NOT NULL,
  `username` VARCHAR(191) NOT NULL,
  `password` VARCHAR(191) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_username_key` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Tabel: categories (kategori buku)
-- --------------------------------------------------------
CREATE TABLE `categories` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `nama` VARCHAR(191) NOT NULL,
  `deskripsi` VARCHAR(191) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Tabel: penerbit
-- --------------------------------------------------------
CREATE TABLE `penerbit` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `nama` VARCHAR(191) NOT NULL,
  `alamat` VARCHAR(191) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Tabel: books (buku)
-- --------------------------------------------------------
CREATE TABLE `books` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `title` VARCHAR(191) NOT NULL,
  `author` VARCHAR(191) NOT NULL,
  `price` INT NOT NULL,
  `stock` INT NOT NULL,
  `userId` INT NOT NULL,
  `kategoriId` INT NOT NULL,
  `penerbitId` INT NOT NULL,
  PRIMARY KEY (`id`),
  KEY `books_userId_fkey` (`userId`),
  KEY `books_kategoriId_fkey` (`kategoriId`),
  KEY `books_penerbitId_fkey` (`penerbitId`),
  CONSTRAINT `books_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `books_kategoriId_fkey` FOREIGN KEY (`kategoriId`) REFERENCES `categories` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `books_penerbitId_fkey` FOREIGN KEY (`penerbitId`) REFERENCES `penerbit` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Tabel: transactions (transaksi)
-- --------------------------------------------------------
CREATE TABLE `transactions` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `qty` INT NOT NULL,
  `total` INT NOT NULL,
  `userId` INT NOT NULL,
  `bookId` INT NOT NULL,
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `transactions_userId_fkey` (`userId`),
  KEY `transactions_bookId_fkey` (`bookId`),
  CONSTRAINT `transactions_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `transactions_bookId_fkey` FOREIGN KEY (`bookId`) REFERENCES `books` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- Selesai. Setelah import, backend sudah bisa langsung dipakai
-- (pastikan .env DATABASE_URL sesuai dengan nama database ini).
-- ============================================================
