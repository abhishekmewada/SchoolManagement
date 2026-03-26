// import { NextResponse } from "next/server";
// import jwt from "jsonwebtoken";

// export function middleware(req) {
//   const token = req.cookies.get("token")?.value;

//   if (!token) {
//     return NextResponse.redirect(new URL("/", req.url));
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     // Admin route protection
//     if (req.nextUrl.pathname.startsWith("/admin")) {
//       if (decoded.role !== "admin") {
//         return NextResponse.redirect(new URL("/", req.url));
//       }
//     }

//     return NextResponse.next();
//   } catch {
//     return NextResponse.redirect(new URL("/", req.url));
//   }
// }

import { NextResponse } from "next/server";

export function middleware(req) {
  return NextResponse.next();
}