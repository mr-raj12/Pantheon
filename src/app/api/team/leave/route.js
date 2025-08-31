import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req) {
  try {
    console.log("Received POST request to leave team");
    const { userId } = await req.json();
    console.log("Parsed userId:", userId);

    if (!userId) {
      console.log("userId missing in request");
      return NextResponse.json(
        { error: "userId is required" },
        { status: 400 }
      );
    }

    // check membership (using composite unique key)
    const member = await prisma.teamMember.findUnique({
      where: { userId },
    });
    console.log("Fetched member:", member);

    if (!member) {
      console.log("User is not a member of any team");
      return NextResponse.json(
        { error: "User is not a member of this team" },
        { status: 400 }
      );
    }

    const teamId = member.teamId;
    console.log("Member's teamId:", teamId);

    if (member.role === "LEADER") {
      console.log("Member is the leader");
      // check if other members exist
      const otherMembers = await prisma.teamMember.findMany({
        where: { teamId, NOT: { userId } },
      });
      console.log("Other members found:", otherMembers.length);

      if (otherMembers.length > 0) {
        console.log("Leader tried to leave but other members exist");
        return NextResponse.json(
          { message: "Leader must transfer leadership or delete the team before leaving" },
          { status: 403 }
        );
      } else {
        // leader is last member → delete team completely
        console.log("Leader is last member, deleting team:", teamId);
        await prisma.team.delete({ where: { id: teamId } });
        return NextResponse.json(
          { message: "Team deleted as leader left (last member)" },
          { status: 200 }
        );
      }
    }

    // normal member leaving
    console.log("Normal member leaving, deleting teamMember:", member.id);
    await prisma.teamMember.delete({ where: { id: member.id } });

    console.log("Left team successfully");
    return NextResponse.json(
      { message: "Left team successfully" },
      { status: 200 }
    );
  } catch (err) {
    console.error("Error in leave team handler:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
