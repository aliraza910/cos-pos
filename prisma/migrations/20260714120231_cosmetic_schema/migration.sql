/*
  Warnings:

  - You are about to drop the `Category` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `CustomerOrder` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `DailyGoldRate` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Exchange` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ExchangeItem` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `GoldPurchase` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `JewelryItem` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Purity` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `RawGoldInventory` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `RepairOrder` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Sale` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `SaleItem` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the column `ipAddress` on the `AuditLog` table. All the data in the column will be lost.
  - You are about to drop the column `categoryId` on the `SupplierPurchaseItem` table. All the data in the column will be lost.
  - You are about to drop the column `description` on the `SupplierPurchaseItem` table. All the data in the column will be lost.
  - You are about to drop the column `grossWeight` on the `SupplierPurchaseItem` table. All the data in the column will be lost.
  - You are about to drop the column `makingCharges` on the `SupplierPurchaseItem` table. All the data in the column will be lost.
  - You are about to drop the column `netWeight` on the `SupplierPurchaseItem` table. All the data in the column will be lost.
  - You are about to drop the column `purityId` on the `SupplierPurchaseItem` table. All the data in the column will be lost.
  - You are about to drop the column `rate` on the `SupplierPurchaseItem` table. All the data in the column will be lost.
  - You are about to drop the column `stoneWeight` on the `SupplierPurchaseItem` table. All the data in the column will be lost.
  - You are about to drop the column `total` on the `SupplierPurchaseItem` table. All the data in the column will be lost.
  - Added the required column `costPrice` to the `SupplierPurchaseItem` table without a default value. This is not possible if the table is not empty.
  - Added the required column `lineTotal` to the `SupplierPurchaseItem` table without a default value. This is not possible if the table is not empty.
  - Added the required column `productId` to the `SupplierPurchaseItem` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Category_name_key";

-- DropIndex
DROP INDEX "CustomerOrder_orderNumber_key";

-- DropIndex
DROP INDEX "DailyGoldRate_date_purityId_key";

-- DropIndex
DROP INDEX "Exchange_exchangeNumber_key";

-- DropIndex
DROP INDEX "GoldPurchase_receiptNumber_key";

-- DropIndex
DROP INDEX "JewelryItem_barcode_key";

-- DropIndex
DROP INDEX "JewelryItem_sku_key";

-- DropIndex
DROP INDEX "Purity_name_key";

-- DropIndex
DROP INDEX "RepairOrder_repairNumber_key";

-- DropIndex
DROP INDEX "Sale_invoiceNumber_key";

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "Category";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "CustomerOrder";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "DailyGoldRate";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "Exchange";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "ExchangeItem";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "GoldPurchase";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "JewelryItem";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "Purity";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "RawGoldInventory";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "RepairOrder";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "Sale";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "SaleItem";
PRAGMA foreign_keys=on;

-- CreateTable
CREATE TABLE "CosmeticCategory" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "CosmeticProduct" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "sku" TEXT NOT NULL,
    "barcode" TEXT,
    "name" TEXT NOT NULL,
    "brand" TEXT,
    "unit" TEXT,
    "categoryId" INTEGER NOT NULL,
    "costPrice" REAL NOT NULL DEFAULT 0,
    "sellingPrice" REAL NOT NULL,
    "quantity" INTEGER NOT NULL DEFAULT 0,
    "minStock" INTEGER NOT NULL DEFAULT 5,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "CosmeticProduct_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "CosmeticCategory" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "CosmeticSale" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "invoiceNumber" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "customerId" INTEGER,
    "discount" REAL NOT NULL DEFAULT 0,
    "tax" REAL NOT NULL DEFAULT 0,
    "grandTotal" REAL NOT NULL,
    "paid" REAL NOT NULL DEFAULT 0,
    "remaining" REAL NOT NULL DEFAULT 0,
    "paymentMethod" TEXT NOT NULL,
    "notes" TEXT,
    "printType" TEXT NOT NULL DEFAULT 'a4',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "CosmeticSale_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "Customer" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "CosmeticSaleItem" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "saleId" INTEGER NOT NULL,
    "productId" INTEGER NOT NULL,
    "quantity" INTEGER NOT NULL,
    "unitPrice" REAL NOT NULL,
    "discount" REAL NOT NULL DEFAULT 0,
    "lineTotal" REAL NOT NULL,
    CONSTRAINT "CosmeticSaleItem_saleId_fkey" FOREIGN KEY ("saleId") REFERENCES "CosmeticSale" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "CosmeticSaleItem_productId_fkey" FOREIGN KEY ("productId") REFERENCES "CosmeticProduct" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_AuditLog" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "userId" INTEGER,
    "userName" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "module" TEXT NOT NULL,
    "recordId" INTEGER,
    "oldValues" TEXT,
    "newValues" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "AuditLog_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_AuditLog" ("action", "createdAt", "id", "module", "newValues", "oldValues", "recordId", "userId", "userName") SELECT "action", "createdAt", "id", "module", "newValues", "oldValues", "recordId", "userId", "userName" FROM "AuditLog";
DROP TABLE "AuditLog";
ALTER TABLE "new_AuditLog" RENAME TO "AuditLog";
CREATE TABLE "new_SupplierPurchaseItem" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "purchaseId" INTEGER NOT NULL,
    "productId" INTEGER NOT NULL,
    "quantity" INTEGER NOT NULL,
    "costPrice" REAL NOT NULL,
    "lineTotal" REAL NOT NULL,
    CONSTRAINT "SupplierPurchaseItem_purchaseId_fkey" FOREIGN KEY ("purchaseId") REFERENCES "SupplierPurchase" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "SupplierPurchaseItem_productId_fkey" FOREIGN KEY ("productId") REFERENCES "CosmeticProduct" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_SupplierPurchaseItem" ("id", "purchaseId", "quantity") SELECT "id", "purchaseId", "quantity" FROM "SupplierPurchaseItem";
DROP TABLE "SupplierPurchaseItem";
ALTER TABLE "new_SupplierPurchaseItem" RENAME TO "SupplierPurchaseItem";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "CosmeticCategory_name_key" ON "CosmeticCategory"("name");

-- CreateIndex
CREATE UNIQUE INDEX "CosmeticProduct_sku_key" ON "CosmeticProduct"("sku");

-- CreateIndex
CREATE UNIQUE INDEX "CosmeticProduct_barcode_key" ON "CosmeticProduct"("barcode");

-- CreateIndex
CREATE UNIQUE INDEX "CosmeticSale_invoiceNumber_key" ON "CosmeticSale"("invoiceNumber");
