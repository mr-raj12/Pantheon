import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req) {
  try {
    const { teamId, teamCode } = await req.json();

    if (!teamId && !teamCode) {
      return NextResponse.json(
        { error: "Provide either teamId or teamCode" },
        { status: 400 }
      );
    }

    let team;

    if (teamId) {
      team = await prisma.team.findUnique({
        where: { id: teamId },
        include: {
          events: { include: { event: true } },
          members: {
            include: {
              user: {
                select: {
                  id: true,
                  name: true,
                  email: true,
                  image: true,
                },
              },
            },
          },
        },
      });
    } else if (teamCode) {
      team = await prisma.team.findUnique({
        where: { teamCode },
        include: {
          events: { include: { event: true } },
          members: {
            include: {
              user: {
                select: {
                  id: true,
                  name: true,
                  email: true,
                  image: true,
                },
              },
            },
          },
        },
      });
    }

    if (!team) {
      return NextResponse.json({ error: "Team not found" }, { status: 404 });
    }

    // map members to include user + contact + role + leader flag + joinedAt
    const members = team.members.map((m) => ({
      id: m.id,
      contact: m.contact,
      role: m.role,
      isLeader: m.role === "LEADER",
      joinedAt: m.createdAt,
      memberName: m.memberName,
      user: m.user,
    }));

    return NextResponse.json(
      { team: { ...team, members } },
      { status: 200 }
    );
  } catch (err) {
    console.error("Error fetching team:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
