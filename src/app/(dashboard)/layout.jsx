 
 import Link from "next/link";
import Menu from "../components/Menu";
 import Navbar from "../components/Navbar";
 export default function DashboardLayout({ children }) {
  return (
    <html lang="en">
      <body >
        <div className="h-screen flex" > 
      {/* left side*/}
       <div className="w-[14%]   md:w-[8%]  lg:w-[16%] xl:w-[14%] bg-white text-gray-400 ">

       <Link href="/"  className="flex items-center justify-center lg:justify-start gap-2" >
         <img src="/images/parkinglogo.jpg" alt="."  height="auto" width="19" />
         <span className="hidden lg:block" >Scario </span>
       </Link>

       <Menu/>

        </div>

{/* ----------------------------------------------------- */}

      {/* right side */}
       <div className="w-[86%] md:w-[92%] lg:w-[84%] xl:w-[86%] bg-purple-300/20  overflow-scroll  " >
       <Navbar/>
       {/* {Children} */}
       {children}
        </div>

        </div>


      </body>
    </html>
  );
}