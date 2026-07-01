/*
  Warnings:

  - Kolom `price` dan `stock` sudah ada di schema.prisma (model Book) tapi
    belum pernah dibuat lewat migration sebelumnya. Migration ini menambahkan
    kolom yang hilang tersebut supaya database sinkron dengan schema.

*/
-- AlterTable
ALTER TABLE `books` ADD COLUMN `price` INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN `stock` INTEGER NOT NULL DEFAULT 0;
