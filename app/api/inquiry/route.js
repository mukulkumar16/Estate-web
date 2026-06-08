import { connectDB } from "@/lib/db";
import Inquiry from "@/models/inquiry";
import { NextResponse } from "next/server";


export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    const { name, email,phone, message} = body;

    // ✅ Validation
    if (!name || !email || !message || !phone) {
      return NextResponse.json(
        { success: false, message: "All fields are required" },
        { status: 400 }
      );
    }

   

    // ✅ Create inquiry
    const inquiry = await Inquiry.create({
      name,
      email,
      phone,
      message,

    
    });

    return NextResponse.json(
      {
        success: true,
        message: "Inquiry sent successfully",
        inquiry,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("INQUIRY ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}