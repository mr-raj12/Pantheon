import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Leader only operation
export async function POST(req) {
  try {

    const { teamId, requesterId } = await req.json();

    if (!teamId || !requesterId) {
      return NextResponse.json(
        { error: "teamId and requesterId are required" },
        { status: 400 }
      );
    }

    // find team with members
    const team = await prisma.team.findUnique({
      where: { id: teamId },
      include: { members: true },
    });

    if (!team) {
      return NextResponse.json({ error: "Team not found" }, { status: 404 });
    }

    // check if requester is the leader
    const leader = team.members.find(
      (m) => m.userId === requesterId && m.role === "LEADER"
    );

    if (!leader) {
      return NextResponse.json(
        { error: "Only the team leader can delete this team" },
        { status: 403 }
      );
    }

    // Check if team has only the leader (can delete) or has other members (cannot delete)
    if (team.members.length > 1) {
      return NextResponse.json(
        { error: "Team has other members. Please remove all members first or transfer leadership before deleting the team." },
        { status: 403 }
      );
    }

    // delete team (members will be deleted automatically due to cascade)
    const deleteResult = await prisma.team.delete({
      where: { id: teamId },
    });

    return NextResponse.json(
      { message: "Team deleted successfully" },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
