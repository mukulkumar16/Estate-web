import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { signToken } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function POST(req) {
  await connectDB();

  try {
    const { name, email, password } = await req.json();

    // Check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // Create token
    const token = signToken(user);

    const response = NextResponse.json({
      message: "Signup successful",
    });

    // 🍪 Store token in cookie
    response.cookies.set("token", token, {
      httpOnly: true,
      secure: true,
      path: "/",
    });

    return response;

  } catch (error) {
    return NextResponse.json(
      { message: "Signup failed" },
      { status: 500 }
    );
  }
}