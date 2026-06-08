import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import { getUserFromToken } from "@/app/authMiddleware/middleware"; // ✅ FIX

export async function GET(req) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const propertyId = searchParams.get("propertyId");

    if (!propertyId) {
      return NextResponse.json(
        { success: false, message: "Property ID is required" },
        { status: 400 }
      );
    }

  
    const user = await getUserFromToken();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

   
    const existingBooking = await Booking.findOne({
      user: user._id,          
      property: propertyId,    
    });

    return NextResponse.json({
      success: true,
      booked: !!existingBooking,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}