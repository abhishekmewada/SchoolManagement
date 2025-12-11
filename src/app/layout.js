 
// import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
 

// src/app/layout.tsx (top mein)
// import { gsap } from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';

// if (typeof window !== 'undefined') {
//   gsap.registerPlugin(ScrollTrigger);
// }

 
 

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
       >
         {children}
      </body>
    </html>
  );
}
