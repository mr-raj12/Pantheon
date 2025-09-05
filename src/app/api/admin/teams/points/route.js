import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkAdminAccess } from "@/lib/adminAuth";

// GET - Fetch all teams with their current points
export async function GET() {
  // Check admin access
  const accessCheck = await checkAdminAccess();
  if (accessCheck) return accessCheck;

  try {
    const teams = await prisma.team.findMany({
      include: {
        members: {
          where: {
            role: 'LEADER'
          },
          select: {
            memberName: true
          },
          take: 1
        }
      },
      orderBy: {
        points: 'desc'
      }
    });

    const teamsWithLeader = teams.map(team => ({
      id: team.id,
      name: team.name,
      teamCode: team.teamCode,
      points: team.points,
      createdAt: team.createdAt,
      leaderName: team.members[0]?.memberName || 'No Leader',
    }));

    return NextResponse.json({
      success: true,
      teams: teamsWithLeader,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch teams" },
      { status: 500 }
    );
  }
}

// PUT - Update team points
export async function PUT(request) {
  // Check admin access
  const accessCheck = await checkAdminAccess();
  if (accessCheck) return accessCheck;

  try {
    const { teamId, points } = await request.json();

    if (!teamId || points === undefined || points === null) {
      return NextResponse.json(
        { success: false, error: "Team ID and points are required" },
        { status: 400 }
      );
    }

    // Validate points is a number
    const pointsNumber = Number(points);
    if (isNaN(pointsNumber) || pointsNumber < 0) {
      return NextResponse.json(
        { success: false, error: "Points must be a valid non-negative number" },
        { status: 400 }
      );
    }

    // Update team points
    const updatedTeam = await prisma.team.update({
      where: {
        id: teamId,
      },
      data: {
        points: pointsNumber,
      },
      select: {
        id: true,
        name: true,
        teamCode: true,
        points: true,
      },
    });

    // Update the last update time
    try {
      await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/admin/last-update`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authResult.token}`,
        },
      });
    } catch (error) {
    }

    return NextResponse.json({
      success: true,
      team: updatedTeam,
      message: `Successfully updated ${updatedTeam.name} points to ${pointsNumber}`,
    });
  } catch (error) {
    
    if (error?.code === 'P2025') {
      return NextResponse.json(
        { success: false, error: "Team not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: false, error: "Failed to update team points" },
      { status: 500 }
    );
  }
}
