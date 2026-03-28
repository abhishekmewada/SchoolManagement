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
 import { verifyToken } from "./lib/token";

export function middleware(req) {
  const token = req.cookies.get("token")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  const user = verifyToken(token);

  if (!user) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // 🔥 ROLE BASED PROTECTION
  if (req.nextUrl.pathname.startsWith("/dashboard/admin") && user.role !== "admin") {
    return NextResponse.redirect(new URL("/dashboard/user", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};


// import { NextResponse } from "next/server";

// export function middleware(req) {
//   return NextResponse.next();
// }