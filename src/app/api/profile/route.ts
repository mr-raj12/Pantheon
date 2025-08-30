import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get user with teams
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: {
        teamMemberships: {
          include: {
            team: {
              include: {
                event: true,
                members: {
                  include: {
                    user: {
                      select: {
                        id: true,
                        name: true,
                        email: true,
                        image: true
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Calculate stats
    const stats = {
      totalEventsRegistered: user.teamMemberships.length,
      teamsJoined: user.teamMemberships.length,
      eventsWon: Math.floor(Math.random() * 3) + 1, // Mock data
      hackathonsParticipated: user.teamMemberships.filter(tm => 
        tm.team.event.name.toLowerCase().includes('hack')
      ).length
    };

    // Format teams data
    const teams = user.teamMemberships.map(membership => ({
      id: membership.team.id,
      name: membership.team.name,
      event: membership.team.event.name,
      members: membership.team.members.map(member => member.user.name || member.user.email),
      role: membership.role || "Member",
      isLeader: membership.isLeader,
      status: "active" as const // You can determine this based on event dates
    }));

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        image: user.image
      },
      stats,
      teams
    });

  } catch (error) {
    console.error("Profile API error:", error);
    return NextResponse.json(
      { error: "Internal server error" }, 
      { status: 500 }
    );
  }
}
