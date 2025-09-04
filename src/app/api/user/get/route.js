import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get('email');
    const uuid = searchParams.get('uuid');

    if (!email && !uuid) {
      return NextResponse.json(
        { error: "Email or UUID is required" },
        { status: 400 }
      );
    }

    let user;
    if (email) {
      user = await prisma.user.findUnique({
        where: { email },
        select: {
          id: true,
          name: true,
          email: true,
          image: true,
          membership: {
            include: {
              team: {
                include: {
                  members: {
                    include: {
                      user: {
                        select: {
                          id: true,
                          name: true,
                          email: true,
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      });
    } else if (uuid) {
      user = await prisma.user.findUnique({
        where: { id: uuid },
        select: {
          id: true,
          name: true,
          email: true,
          image: true,
          membership: {
            include: {
              team: {
                include: {
                  members: {
                    include: {
                      user: {
                        select: {
                          id: true,
                          name: true,
                          email: true,
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      });
    }

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    // Transform the response to include team info
    let teamInfo = null;
    if (user.membership && user.membership.team) {
      const team = user.membership.team;
      const leader = team.members.find(member => member.role === 'LEADER');
      
      teamInfo = {
        _id: team.id,
        teamName: team.name,
        teamCode: team.teamCode,
        points: team.points,
        leaderName: leader ? leader.memberName : 'No Leader',
        members: team.members.map(member => ({
          name: member.memberName,
          rollNumber: member.contact,
          mobileNumber: member.contact,
        })),
        createdAt: team.createdAt,
      };
    }

    return NextResponse.json({
      user: {
        uuid: user.id,
        name: user.name,
        email: user.email,
        image: user.image,
      },
      team: teamInfo,
    });

  } catch (error) {
    console.error("Error fetching user:", error);
    return NextResponse.json(
      { error: "Failed to fetch user" },
      { status: 500 }
    );
  }
}
