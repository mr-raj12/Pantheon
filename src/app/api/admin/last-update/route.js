import { NextResponse } from "next/server"
import { checkAdminAccess } from "@/lib/adminAuth"

// In-memory storage for last update time (in production, use Redis or database)
let lastUpdateTime = new Date().toISOString()

export async function GET() {
  try {
    return NextResponse.json({ 
      lastUpdated: lastUpdateTime,
      success: true 
    })
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch last update time" },
      { status: 500 }
    )
  }
}

export async function POST(request) {
  try {
    // Check admin access
    const accessCheck = await checkAdminAccess();
    if (accessCheck) return accessCheck;

    // Update the last update time
    lastUpdateTime = new Date().toISOString()
    
    return NextResponse.json({ 
      lastUpdated: lastUpdateTime,
      success: true 
    })
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update last update time" },
      { status: 500 }
    )
  }
}
