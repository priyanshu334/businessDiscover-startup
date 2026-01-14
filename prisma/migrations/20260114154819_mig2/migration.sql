/*
  Warnings:

  - A unique constraint covering the columns `[name,userId]` on the table `Interest` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Interest_name_userId_key" ON "Interest"("name", "userId");
