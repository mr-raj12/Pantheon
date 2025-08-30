import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { v4 as uuidv4 } from "uuid";

export async function POST(req) {
  try {
    const { team_name, userId, contact, memberName, eventId } = await req.json();

    // validate input
    if (!team_name || !userId || !contact || !memberName || !eventId) {
      return NextResponse.json(
        { error: "team_name, userId, contact, memberName, and eventId are required" },
        { status: 400 }
      );
    }

    // check if user is already in a team
    const existingMember = await prisma.teamMember.findUnique({
      where: { userId },
    });
    if (existingMember) {
      return NextResponse.json(
        { error: "User is already in a team" },
        { status: 400 }
      );
    }

    // generate unique teamCode (short)
    let teamCode;
    let exists = true;
    do {
      teamCode = uuidv4().slice(0, 6); // e.g. "a1b2c3"
      const team = await prisma.team.findUnique({ where: { teamCode } });
      exists = !!team;
    } while (exists);

    // create team, leader, and link to event
    const team = await prisma.team.create({
      data: {
        name: team_name,
        teamCode,
        members: {
          create: {
            userId,
            contact,
            memberName,
            role: "LEADER",
          },
        },
        events: {
          create: {
            eventId,
          },
        },
      },
      include: {
        members: { include: { user: true } },
        events: { include: { event: true } },
      },
    });

    return NextResponse.json(
      { message: "Team created successfully", team },
      { status: 201 }
    );
  } catch (err) {
    console.error("Error creating team:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
