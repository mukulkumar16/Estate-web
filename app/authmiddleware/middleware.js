import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth";
import User from "@/models/User";
import { connectDB } from "@/lib/db";

export const getUserFromToken = async () => {
  await connectDB();

  // ✅ FIX HERE
  const cookieStore = await cookies();

  const token = cookieStore.get("token")?.value;

  if (!token) return null;

  const decoded = verifyToken(token);
  if (!decoded) return null;

  const user = await User.findById(decoded.id).select("-password");

  return user;
};