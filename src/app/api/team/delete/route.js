import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Leader only operation
export async function POST(req) {
  try {
    console.log("Received request to delete team");

    const { teamId, requesterId } = await req.json();
    console.log("Request body:", { teamId, requesterId });

    if (!teamId || !requesterId) {
      console.log("Missing teamId or requesterId");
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
    console.log("Fetched team:", team);

    if (!team) {
      console.log("Team not found for id:", teamId);
      return NextResponse.json({ error: "Team not found" }, { status: 404 });
    }

    // check if requester is the leader
    const leader = team.members.find(
      (m) => m.userId === requesterId && m.role === "LEADER"
    );
    console.log("Leader found:", leader);

    if (!leader) {
      console.log("Requester is not the team leader:", requesterId);
      return NextResponse.json(
        { error: "Only the team leader can delete this team" },
        { status: 403 }
      );
    }

    if(leader && team.members.length === 1) {
      console.log("Deleting team:", teamId);
      return NextResponse.json({ message: "Deleting team..." });
    }
    else{
      console.log("Team has other members, cannot delete:, Please transfer leadership", teamId);
      return NextResponse.json(
        { error: "Team has other members, cannot delete" },
        { status: 403 }
      );
    }

    console.log("Deleting team:", teamId);
    return NextResponse.json({ message: "Deleting team..." });
    // delete team (members will be deleted automatically due to cascade)
    const deleteResult = await prisma.team.delete({
      where: { id: teamId },
    });
    console.log("Deleted team:", deleteResult);

    return NextResponse.json(
      { message: "Team deleted successfully" },
      { status: 200 }
    );
  } catch (err) {
    console.error("Error deleting team:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
