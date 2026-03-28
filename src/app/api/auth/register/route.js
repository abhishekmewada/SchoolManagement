import { connectDB } from "@/lib/connectDB";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req) {
  
     await connectDB();

  const { name, email, password, role } = await req.json();

  const hashedPassword = await bcrypt.hash(password, 10);

 const existingUser = await User.findOne({email});
 if(existingUser){  
  return NextResponse.json(
    { message: "email already registered"},
    { status: 400 }
    )
 }
 try {
  await User.create({
      name,
      email,
      password: hashedPassword,
    });
    return NextResponse.json(
      { message: "User created ✅" },
      { status: 201 }
    ); 
  } catch (error) {
    console.error(error);

    if (error.code === 11000) {
      // Duplicate key error
     return NextResponse.json({ message: "Username or email already exists" },{ status:400 });
    } else {
     return NextResponse.json({ message: "Internal server error" },{status:500});
    }
  }
}


 