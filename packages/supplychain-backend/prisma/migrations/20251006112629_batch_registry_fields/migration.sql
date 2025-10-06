/*
  Warnings:

  - A unique constraint covering the columns `[supplierId,batchNumber]` on the table `material_batches` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `batchHash` to the `material_batches` table without a default value. This is not possible if the table is not empty.
  - Added the required column `batchNumber` to the `material_batches` table without a default value. This is not possible if the table is not empty.
  - Added the required column `materialSpec` to the `material_batches` table without a default value. This is not possible if the table is not empty.
  - Added the required column `productionDate` to the `material_batches` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."material_batches" ADD COLUMN     "batchHash" TEXT NOT NULL,
ADD COLUMN     "batchNumber" TEXT NOT NULL,
ADD COLUMN     "certificateUrls" TEXT[],
ADD COLUMN     "materialSpec" TEXT NOT NULL,
ADD COLUMN     "onChainBatchId" INTEGER,
ADD COLUMN     "productionDate" TIMESTAMP(3) NOT NULL;

-- CreateIndex
CREATE INDEX "material_batches_createdAt_idx" ON "public"."material_batches"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "material_batches_supplierId_batchNumber_key" ON "public"."material_batches"("supplierId", "batchNumber");
