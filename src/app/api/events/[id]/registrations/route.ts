import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"; // adjust path

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id: eventId } = await params;
    const { searchParams } = new URL(req.url);
    const teamCode = searchParams.get("teamCode");

    if (!teamCode) {
      return NextResponse.json(
        { error: "teamCode is required" },
        { status: 400 }
      );
    }

    // 1. Find team by code
    const team = await prisma.team.findUnique({
      where: { teamCode },
      select: { id: true, name: true, teamCode: true },
    });

    if (!team) {
      return NextResponse.json({ error: "Invalid team code" }, { status: 404 });
    }

    // 2. Check if team registered for this event
    const registration = await prisma.teamEvent.findUnique({
      where: {
        teamId_eventId: { teamId: team.id, eventId },
      },
      include: {
        members: {
          include: {
            teamMember: {
              select: { id: true, memberName: true, role: true, contact: true },
            },
          },
        },
      },
    });

    if (!registration) {
      return NextResponse.json({
        registered: false,
        team: { id: team.id, name: team.name, teamCode: team.teamCode },
        eventId,
      });
    }

    return NextResponse.json({
      registered: true,
      data: {
        team,
        eventId: registration.eventId,
        members: registration.members.map((m:any) => ({
          id: m.teamMember.id,
          memberName: m.teamMember.memberName,
          role: m.teamMember.role,
          contact: m.teamMember.contact,
        })),
      },
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
