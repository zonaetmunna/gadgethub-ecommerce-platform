/*
  Warnings:

  - You are about to drop the column `shippingName` on the `orders` table. All the data in the column will be lost.
  - Added the required column `billingAddress` to the `orders` table without a default value. This is not possible if the table is not empty.
  - Added the required column `billingCity` to the `orders` table without a default value. This is not possible if the table is not empty.
  - Added the required column `billingEmail` to the `orders` table without a default value. This is not possible if the table is not empty.
  - Added the required column `billingFirstName` to the `orders` table without a default value. This is not possible if the table is not empty.
  - Added the required column `billingLastName` to the `orders` table without a default value. This is not possible if the table is not empty.
  - Added the required column `billingState` to the `orders` table without a default value. This is not possible if the table is not empty.
  - Added the required column `billingZip` to the `orders` table without a default value. This is not possible if the table is not empty.
  - Added the required column `shippingFirstName` to the `orders` table without a default value. This is not possible if the table is not empty.
  - Added the required column `shippingLastName` to the `orders` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "orders" DROP COLUMN "shippingName",
ADD COLUMN     "billingAddress" TEXT NOT NULL,
ADD COLUMN     "billingCity" TEXT NOT NULL,
ADD COLUMN     "billingCountry" TEXT NOT NULL DEFAULT 'US',
ADD COLUMN     "billingEmail" TEXT NOT NULL,
ADD COLUMN     "billingFirstName" TEXT NOT NULL,
ADD COLUMN     "billingLastName" TEXT NOT NULL,
ADD COLUMN     "billingPhone" TEXT,
ADD COLUMN     "billingState" TEXT NOT NULL,
ADD COLUMN     "billingZip" TEXT NOT NULL,
ADD COLUMN     "shippingFirstName" TEXT NOT NULL,
ADD COLUMN     "shippingLastName" TEXT NOT NULL;
