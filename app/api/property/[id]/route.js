import { NextResponse } from "next/server";
import Property from "@/models/Property";
import { connectDB } from "../../../../lib/db";

export async function GET(req, context) {
    try {
  const params = await context.params;  // ✅ FIX

  console.log("PARAM ID:", params.id);



    console.log("PARAM ID:", params.id);

    await connectDB();

    if (!params.id) {
      return NextResponse.json(
        { success: false, message: "Invalid ID" },
        { status: 400 }
      );
    }

    const property = await Property.findById(params.id);

    console.log("PROPERTY:", property);

    if (!property) {
      return NextResponse.json(
        { success: false, message: "Property not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      property,
    });

  } catch (error) {
    console.error("API ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
