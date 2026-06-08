import { NextResponse } from "next/server";
import {connectDB} from "@/lib/db";
import Property from "@/models/Property";


// ✅ CREATE PROPERTY
export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    const property = await Property.create(body);

    return NextResponse.json({
      success: true,
      message: "Property added successfully",
      property,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}


// ✅ GET ALL PROPERTIES
export async function GET() {
  try {
    await connectDB();

    const properties = await Property.find()
      .populate("owner", "name email")
      .sort({ createdAt: -1 });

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


