 import { connectDB } from "@/lib/connectDB";

import User from "@/models/User";

// 👉 GET users
export async function GET() {
  await connectDB();

  const users = await User.find();

  return Response.json(users);
}

// 👉 POST user
export async function POST(req) {
  await connectDB();

  const body = await req.json();

  const newUser = await User.create(body);

  return Response.json(newUser);
}