import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Review from "@/models/Review";
import { getUserFromToken } from "@/app/authMiddleware/middleware";

// 👉 POST: Add review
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

    const { property, rating, comment } = await req.json();

    if (!property || !rating) {
      return NextResponse.json(
        { success: false, message: "Missing fields" },
        { status: 400 }
      );
    }

    // ❌ Prevent duplicate review
    const existing = await Review.findOne({
      user: user._id,
      property,
    });

    if (existing) {
      return NextResponse.json(
        { success: false, message: "Already reviewed" },
        { status: 400 }
      );
    }

    const review = await Review.create({
      user: user._id,
      property,
      rating,
      comment,
    });

    return NextResponse.json({
      success: true,
      review,
    });

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}