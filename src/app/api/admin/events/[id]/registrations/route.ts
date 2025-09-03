// /admin/events/[id]/registrations/

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
// import { getServerSession } from "next-auth"; // if using NextAuth
// import { authOptions } from "@/lib/auth"; // adjust if needed

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id: eventId } = await params;

    // ✅ Optional: Protect with authentication/role check
    // const session = await getServerSession(authOptions);
    // if (!session || (session.user.role !== "ADMIN" && session.user.role !== "CLUB_ADMIN")) {
    //   return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    // }

    // 1. Fetch event with all registered teams + members
    const event = await prisma.event.findUnique({
      where: { id: eventId },
      include: {
        teams: {
          include: {
            team: {
              select: { id: true, name: true, teamCode: true },
            },
            members: {
              include: {
                teamMember: {
                  select: {
                    id: true,
                    memberName: true,
                    role: true,
                    contact: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!event) {
      return NextResponse.json(
        { error: "Event not found" },
        { status: 404 }
      );
    }

    // 2. Shape response
    const data = {
      event: {
        id: event.id,
        name: event.name,
        description: event.description,
      },
      teams: event.teams.map((t) => ({
        id: t.team.id,
        name: t.team.name,
        teamCode: t.team.teamCode,
        members: t.members.map((m) => ({
          id: m.teamMember.id,
          memberName: m.teamMember.memberName,
          role: m.teamMember.role,
          contact: m.teamMember.contact,
        })),
      })),
    };

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("Admin registrations route error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
