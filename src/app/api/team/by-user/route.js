import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req) {
  try {
    const { userId } = await req.json();

    if (!userId) {
      return NextResponse.json(
        { error: "userId is required" },
        { status: 400 }
      );
    }

    // find membership for this user
    const membership = await prisma.teamMember.findUnique({
      where: { userId },
      include: {
        team: {
          include: {
            events: { include: { event: true } },
            members: {
              include: {
                user: {
                  select: { id: true, name: true, email: true, image: true },
                },
              },
            },
          },
        },
      },
    });

    if (!membership) {
      return NextResponse.json(
        { message: "User is not part of any team" },
        { status: 404 }
      );
    }

    // normalize members output
    const members = membership.team.members.map((m) => ({
      id: m.id,
      contact: m.contact,
      role: m.role,
      isLeader: m.role === "LEADER",
      joinedAt: m.createdAt,
      memberName: m.memberName,
      user: m.user,
    }));

    return NextResponse.json(
      { team: { ...membership.team, members } },
      { status: 200 }
    );
  } catch (err) {
    console.error("Get my team error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
