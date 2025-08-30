/*
  Warnings:

  - You are about to drop the column `maxTeamSize` on the `Event` table. All the data in the column will be lost.
  - You are about to drop the column `minTeamSize` on the `Event` table. All the data in the column will be lost.
  - You are about to drop the column `eventId` on the `Team` table. All the data in the column will be lost.
  - You are about to drop the column `isLeader` on the `TeamMember` table. All the data in the column will be lost.
  - You are about to drop the column `joinedAt` on the `TeamMember` table. All the data in the column will be lost.
  - The `role` column on the `TeamMember` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - A unique constraint covering the columns `[teamCode]` on the table `Team` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[userId]` on the table `TeamMember` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[userId,teamId]` on the table `TeamMember` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `teamCode` to the `Team` table without a default value. This is not possible if the table is not empty.
  - Added the required column `contact` to the `TeamMember` table without a default value. This is not possible if the table is not empty.
  - Added the required column `memberName` to the `TeamMember` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "public"."TeamRole" AS ENUM ('LEADER', 'MEMBER');

-- DropForeignKey
ALTER TABLE "public"."Team" DROP CONSTRAINT "Team_eventId_fkey";

-- DropIndex
DROP INDEX "public"."TeamMember_teamId_isLeader_idx";

-- DropIndex
DROP INDEX "public"."TeamMember_teamId_userId_key";

-- AlterTable
ALTER TABLE "public"."Event" DROP COLUMN "maxTeamSize",
DROP COLUMN "minTeamSize";

-- AlterTable
ALTER TABLE "public"."Team" DROP COLUMN "eventId",
ADD COLUMN     "teamCode" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "public"."TeamMember" DROP COLUMN "isLeader",
DROP COLUMN "joinedAt",
ADD COLUMN     "contact" TEXT NOT NULL,
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "memberName" TEXT NOT NULL,
DROP COLUMN "role",
ADD COLUMN     "role" "public"."TeamRole" NOT NULL DEFAULT 'MEMBER';

-- CreateTable
CREATE TABLE "public"."TeamEvent" (
    "id" TEXT NOT NULL,
    "teamId" TEXT NOT NULL,
    "eventId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TeamEvent_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TeamEvent_teamId_eventId_key" ON "public"."TeamEvent"("teamId", "eventId");

-- CreateIndex
CREATE UNIQUE INDEX "Team_teamCode_key" ON "public"."Team"("teamCode");

-- CreateIndex
CREATE UNIQUE INDEX "TeamMember_userId_key" ON "public"."TeamMember"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "TeamMember_userId_teamId_key" ON "public"."TeamMember"("userId", "teamId");

-- AddForeignKey
ALTER TABLE "public"."TeamEvent" ADD CONSTRAINT "TeamEvent_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "public"."Team"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."TeamEvent" ADD CONSTRAINT "TeamEvent_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "public"."Event"("id") ON DELETE CASCADE ON UPDATE CASCADE;
