import { NextResponse } from "next/server";
import Property from "@/models/Property";
import { connectDB } from "../../../../lib/db";

export async function GET(req) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);

    const city = searchParams.get("city");
    const state = searchParams.get("state");
    const country = searchParams.get("country");

    let filter = {};

    if (city) {
      filter["location.city"] = { $regex: city, $options: "i" };
    }

    if (state) {
      filter["location.state"] = { $regex: state, $options: "i" };
    }

    if (country) {
      filter["location.country"] = { $regex: country, $options: "i" };
    }

    const properties = await Property.find(filter).sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      properties,
    });

  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}