import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req) {
  try {
    const { teamId, userId } = await req.json();

    if (!teamId || !userId) {
      return NextResponse.json(
        { error: "teamId and userId are required" },
        { status: 400 }
      );
    }

    // check membership (composite unique key)
    const member = await prisma.teamMember.findUnique({
      where: { teamId_userId: { teamId, userId } },
    });

    if (!member) {
      return NextResponse.json(
        { error: "User is not a member of this team" },
        { status: 400 }
      );
    }

    if (member.role === "LEADER") {
      // check if other members exist
      const otherMembers = await prisma.teamMember.findMany({
        where: { teamId, NOT: { userId } },
      });

      if (otherMembers.length > 0) {
        return NextResponse.json(
          {
            error:
              "Leader must transfer leadership before leaving the team",
          },
          { status: 400 }
        );
      } else {
        // leader is last member → delete team completely
        await prisma.team.delete({ where: { id: teamId } });
        return NextResponse.json(
          {
            message: "Team deleted as leader left (last member)",
          },
          { status: 200 }
        );
      }
    }

    // normal member leaving
    await prisma.teamMember.delete({ where: { id: member.id } });

    return NextResponse.json(
      { message: "Left team successfully" },
      { status: 200 }
    );
  } catch (err) {
    console.error("Leave team error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
