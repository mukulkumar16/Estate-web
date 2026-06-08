import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { getUserFromToken } from "@/app/authMiddleware/middleware"; 

export async function POST(req) {
  try {
    await connectDB();


    const user = await getUserFromToken();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { property, visitDate } = body;


    if (!property || !visitDate) {
      return NextResponse.json(
        { success: false, message: "All fields required" },
        { status: 400 }
      );
    }

    if (!mongoose.Types.ObjectId.isValid(property)) {
      return NextResponse.json(
        { success: false, message: "Invalid property ID" },
        { status: 400 }
      );
    }

   
    const existing = await Booking.findOne({
      user: user._id,
      property,
      visitDate,
    });

    if (existing) {
      return NextResponse.json(
        { success: false, message: "Already booked for this date" },
        { status: 400 }
      );
    }

    // ✅ Create booking
    const booking = await Booking.create({
      user: user._id,
      property,
      visitDate,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Booking successful",
        booking,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("BOOKING ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}