import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req) {
  try {
    const { teamId, currentLeaderId, newLeaderId } = await req.json();

    // validation
    if (!teamId || !currentLeaderId || !newLeaderId) {
      return NextResponse.json(
        { error: "teamId, currentLeaderId and newLeaderId are required" },
        { status: 400 }
      );
    }

    if (currentLeaderId === newLeaderId) {
      return NextResponse.json(
        { error: "New leader must be different from current leader" },
        { status: 400 }
      );
    }

    // fetch team with members
    const team = await prisma.team.findUnique({
      where: { id: teamId },
      include: {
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

    if (!team) {
      return NextResponse.json({ error: "Team not found" }, { status: 404 });
    }

    // verify current leader
    const leader = team.members.find(
      (m) => m.userId === currentLeaderId && m.role === "LEADER"
    );
    if (!leader) {
      return NextResponse.json(
        { error: "Only the current leader can transfer leadership" },
        { status: 403 }
      );
    }

    // verify new leader is a member
    const newLeader = team.members.find((m) => m.userId === newLeaderId);
    if (!newLeader) {
      return NextResponse.json(
        { error: "New leader must already be a team member" },
        { status: 400 }
      );
    }

    // perform updates atomically
    // await prisma.$transaction([
    //   prisma.teamMember.update({
    //     where: { teamId_userId: { teamId, userId: currentLeaderId } },
    //     data: { role: "MEMBER" },
    //   }),
    //   prisma.teamMember.update({
    //     where: { teamId_userId: { teamId, userId: newLeaderId } },
    //     data: { role: "LEADER" },
    //   }),
    // ]);

    // // fetch updated team
    // const updatedTeam = await prisma.team.findUnique({
    //   where: { id: teamId },
    //   include: {
    //     members: {
    //       include: {
    //         user: {
    //           select: {
    //             id: true,
    //             name: true,
    //             email: true,
    //             image: true,
    //           },
    //         },
    //       },
    //     },
    //   },
    // });
    await prisma.$transaction([
      prisma.teamMember.update({
        where: { userId_teamId: { userId: currentLeaderId, teamId } },
        data: { role: "MEMBER" },
      }),
      prisma.teamMember.update({
        where: { userId_teamId: { userId: newLeaderId, teamId } },
        data: { role: "LEADER" },
      }),
    ]);

    // fetch updated team
    const updatedTeam = await prisma.team.findUnique({
      where: { id: teamId },
      include: {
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

    return NextResponse.json(
      {
        message: "Leadership transferred successfully",
        team: updatedTeam,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("Transfer leadership error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
