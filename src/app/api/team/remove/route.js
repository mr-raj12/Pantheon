import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Remove a member from a team (only leader can do this)
export async function POST(req) {
  try {
    const { teamId, userId, requesterId } = await req.json();

    if (!teamId || !userId || !requesterId) {
      return NextResponse.json(
        { error: "teamId, userId, and requesterId are required" },
        { status: 400 }
      );
    }

    // fetch team with members
    const team = await prisma.team.findUnique({
      where: { id: teamId },
      include: { members: true },
    });

    if (!team) {
      return NextResponse.json({ error: "Team not found" }, { status: 404 });
    }

    // check if requester is leader
    const leader = team.members.find(
      (m) => m.userId === requesterId && m.role === "LEADER"
    );
    if (!leader) {
      return NextResponse.json(
        { error: "Only the team leader can remove members" },
        { status: 403 }
      );
    }
    console.log("Leader verified:", leader.userId);

    // check membership of target user
    const member = await prisma.teamMember.findUnique({
      where: { userId_teamId: { userId, teamId } },
    });

    if (!member) {
      return NextResponse.json(
        { error: "User is not a member of this team" },
        { status: 400 }
      );
    }

    // prevent removing leader
    if (member.role === "LEADER") {
      return NextResponse.json(
        { error: "Leader cannot be removed from the team" },
        { status: 400 }
      );
    }

    // remove member
    await prisma.teamMember.delete({
      where: { userId_teamId: { userId, teamId } },
    });

    return NextResponse.json(
      { message: "Member removed successfully" },
      { status: 200 }
    );
  } catch (err) {
    console.error("Error removing member:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
