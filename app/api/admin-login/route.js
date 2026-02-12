import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/config/db";

export async function POST(req) {
  const { username, password } = await req.json();

  const [rows] = await db.execute(
    "SELECT * FROM admincredentials WHERE username = ?",
    [username]
  );

  if (rows.length === 0) {
    return NextResponse.json(
      { message: "Invalid credentials" },
      { status: 401 }
    );
  }

  const admin = rows[0];
  let isMatch = false;
  if (admin.password.startsWith("$2")) {
    isMatch = await bcrypt.compare(password, admin.password);
  } 
  else {
    if (password === admin.password) {
      isMatch = true;
      const hashed = await bcrypt.hash(password, 10);

      await db.execute(
        "UPDATE admincredentials SET password = ? WHERE id = ?",
        [hashed, admin.id]
      );
    }
  }

  if (!isMatch) {
    return NextResponse.json(
      { message: "Invalid credentials" },
      { status: 401 }
    );
  }
  const response = NextResponse.json({ success: true });

  response.cookies.set("admin_auth", "true", {
    httpOnly: true,
    path: "/",         
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 2,     
  });

  return response;
}
