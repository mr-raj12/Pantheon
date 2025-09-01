import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"; // adjust path

export async function POST(req: NextRequest) {
  try {
    const { teamId, teamCode, eventId, eventName, memberIds } = await req.json();

    if (!teamId || !teamCode || !eventId || !Array.isArray(memberIds)) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    // 1. Validate team
    const team = await prisma.team.findUnique({
      where: { id: teamId },
      include: { members: true },
    });

    if (!team || team.teamCode !== teamCode) {
      return NextResponse.json({ error: "Invalid team or team code" }, { status: 400 });
    }

    // 2. Validate or create event
    const event = await prisma.event.upsert({
      where: { id: eventId },
      update: {}, // do nothing if exists
      create: { id: eventId, name: eventName || "Unnamed Event" },
    });

    // 3. Check if already registered
    const existing = await prisma.teamEvent.findUnique({
      where: { teamId_eventId: { teamId, eventId } },
    });

    if (existing) {
      return NextResponse.json({ error: "Team already registered for this event" }, { status: 400 });
    }

    // 4. Create TeamEvent
    const teamEvent = await prisma.teamEvent.create({
      data: {
        teamId,
        eventId,
      },
    });

    // 5. Register members
    const validMemberIds = team.members.map((m) => m.id);
    const filteredMemberIds = memberIds.filter((id: string) =>
      validMemberIds.includes(id)
    );

    if (filteredMemberIds.length === 0) {
      return NextResponse.json({ error: "No valid members selected" }, { status: 400 });
    }

    await prisma.teamEventMember.createMany({
      data: filteredMemberIds.map((memberId: string) => ({
        teamEventId: teamEvent.id,
        teamMemberId: memberId,
      })),
      skipDuplicates: true,
    });

    // 6. Return success
    const registered = await prisma.teamEvent.findUnique({
      where: { id: teamEvent.id },
      include: {
        event: true,
        team: {
          include: { members: true },
        },
        members: {
          include: { teamMember: true },
        },
      },
    });

    return NextResponse.json({ success: true, data: registered }, { status: 201 });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
