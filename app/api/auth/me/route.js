import { NextResponse } from "next/server";
// import { getUserFromToken } from '@/authmiddleware/middleware';
import { getUserFromToken } from "../../../authMiddleware/middleware";

export async function GET() {
  const user = await getUserFromToken();

  if (!user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json(user);
}