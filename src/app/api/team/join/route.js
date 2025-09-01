import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req) {
  try {
    const { teamCode, userId, contact, memberName } = await req.json();

    // validate input
    if (!teamCode || !userId || !contact || !memberName) {
      return NextResponse.json(
        { error: "teamCode, userId, contact, and memberName are required" },
        { status: 400 }
      );
    }

    // check if user is already in some team
    const existingMember = await prisma.teamMember.findUnique({
      where: { userId },
    });
    if (existingMember) {
      return NextResponse.json(
        { error: "User is already in a team" },
        { status: 400 }
      );
    }

    // find team with members
    const team = await prisma.team.findUnique({
      where: { teamCode },
      include: { members: true, events: { include: { event: true } } },
    });

    if (!team) {
      return NextResponse.json({ error: "Team not found" }, { status: 404 });
    }

    // enforce max team size
    const MAX_TEAM_SIZE = 5;
    if (team.members.length >= MAX_TEAM_SIZE) {
      return NextResponse.json(
        { error: `Team is already full. Max ${MAX_TEAM_SIZE} members allowed` },
        { status: 400 }
      );
    }

    // add new member
    const member = await prisma.teamMember.create({
      data: {
        teamId: team.id,
        userId,
        contact,
        memberName,
        role: "MEMBER",
      },
      include: {
        user: true,
        team: { 
          include: { 
            members: { include: { user: true } }, 
            events: { include: { event: true } } 
          } 
        },
      },
    });

    return NextResponse.json(
      { message: "Joined team successfully", member },
      { status: 200 }
    );
  } catch (err) {
    console.error("Error joining team:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
