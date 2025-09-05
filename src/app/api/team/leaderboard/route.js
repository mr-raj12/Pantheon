import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 10;
    const skip = (page - 1) * limit;

    // Get teams with their members, sorted by points in descending order
    const teams = await prisma.team.findMany({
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
      orderBy: {
        points: 'desc',
      },
      skip,
      take: limit,
    });

    // Get total count for pagination
    const totalTeams = await prisma.team.count();
    const totalPages = Math.ceil(totalTeams / limit);

    // Transform the data to match the expected format
    const transformedTeams = teams.map(team => {
      const leader = team.members.find(member => member.role === 'LEADER');
      
      return {
        _id: team.id,
        teamName: team.name,
        teamCode: team.teamCode,
        points: team.points,
        leaderName: leader ? leader.memberName : 'No Leader',
        members: team.members.map(member => ({
          name: member.memberName,
          rollNumber: member.contact, // Using contact as rollNumber for now
          mobileNumber: member.contact,
        })),
        createdAt: team.createdAt,
      };
    });

    // Get last update time
    let lastUpdated = new Date().toISOString();
    try {
      const lastUpdateResponse = await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/admin/last-update`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (lastUpdateResponse.ok) {
        const lastUpdateData = await lastUpdateResponse.json();
        lastUpdated = lastUpdateData.lastUpdated;
      }
    } catch (error) {
    }

    return NextResponse.json({
      teams: transformedTeams,
      totalPages,
      currentPage: page,
      totalTeams,
      lastUpdated,
    });

  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch teams" },
      { status: 500 }
    );
  }
}
