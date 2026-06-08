import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { getUserFromToken } from "@/app/authMiddleware/middleware";


export async function GET() {
  try {
    await connectDB();

    const user = await getUserFromToken();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const userData = await User.findById(user._id).select("-password");

    return NextResponse.json({
      success: true,
      user: userData,
    });

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}



export async function PUT(req) {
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

    const { name, email } = body;

    
    if (!name || !email) {
      return NextResponse.json(
        { success: false, message: "Name and email required" },
        { status: 400 }
      );
    }

    const updatedUser = await User.findByIdAndUpdate(
      user._id,
      { name, email },
      { new: true }
    ).select("-password");

    return NextResponse.json({
      success: true,
      user: updatedUser,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { success: false, message: "Update failed" },
      { status: 500 }
    );
  }
}