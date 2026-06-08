import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Review from "@/models/Review";

export async function GET(req, { params }) {
  try {
    await connectDB();

    const reviews = await Review.find({
      property: params.propertyId,
    })
      .populate("user", "name") 
      .sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      reviews,
    });

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false },
      { status: 500 }
    );
  }
}