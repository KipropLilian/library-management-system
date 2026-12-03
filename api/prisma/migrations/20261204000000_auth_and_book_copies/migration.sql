-- AlterTable: credentials for login (table must be empty or backfilled before applying)
ALTER TABLE "User" ADD COLUMN "password" TEXT NOT NULL;

-- AlterTable: number of physical copies held by the library
ALTER TABLE "Book" ADD COLUMN "totalCopies" INTEGER NOT NULL DEFAULT 1;
