-- CreateTable
CREATE TABLE "public"."TeamEventMember" (
    "id" TEXT NOT NULL,
    "teamEventId" TEXT NOT NULL,
    "teamMemberId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TeamEventMember_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TeamEventMember_teamEventId_teamMemberId_key" ON "public"."TeamEventMember"("teamEventId", "teamMemberId");

-- AddForeignKey
ALTER TABLE "public"."TeamEventMember" ADD CONSTRAINT "TeamEventMember_teamEventId_fkey" FOREIGN KEY ("teamEventId") REFERENCES "public"."TeamEvent"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."TeamEventMember" ADD CONSTRAINT "TeamEventMember_teamMemberId_fkey" FOREIGN KEY ("teamMemberId") REFERENCES "public"."TeamMember"("id") ON DELETE CASCADE ON UPDATE CASCADE;
