/*
  Warnings:

  - You are about to drop the column `image_url` on the `Products` table. All the data in the column will be lost.
  - You are about to drop the column `is_active` on the `Products` table. All the data in the column will be lost.
  - Added the required column `imageUrl` to the `Products` table without a default value. This is not possible if the table is not empty.
  - Added the required column `isActive` to the `Products` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Products" DROP COLUMN "image_url",
DROP COLUMN "is_active",
ADD COLUMN     "imageUrl" TEXT NOT NULL,
ADD COLUMN     "isActive" BOOLEAN NOT NULL;
