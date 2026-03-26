  import "./globals.css";
 import { AuthProvider } from "@/context/AuthContext";
 import Providers from "./providers";
 //  problem yha aa rhi he
 
 export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>

        <AuthProvider>
         <Providers>
          {children}
        </Providers>        
          </AuthProvider>

      </body>
    </html>
  );
}
