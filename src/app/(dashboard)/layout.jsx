 "use client"
 import Link from "next/link";
import Menu from "../components/Menu";
 import Navbar from "../components/Navbar";
//  import { useSelector } from "react-redux";

  export default function DashboardLayout({ children }) {

    // const {role} = useSelector((state) => state.auth)

    const menu = {
    admin: ["Dashboard", "Students", "Teachers"],
    teacher: ["Dashboard", "Students"],
    student: ["Dashboard"],
  };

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

       <Menu  />  
        {/* <aside className="w-60 bg-gray-800 text-white">
        {menu[role]?.map((item, i) => (
          <p key={i}>{item}</p>
        ))}
      </aside> */}


        </div>

{/* ----------------------------------------------------- */}

      {/* right side */}
       <div className="w-[86%] md:w-[92%] lg:w-[84%] xl:w-[86%] bg-purple-300/20  overflow-scroll scrollbar-hide  " >
       <div className=""  >
       <Navbar/>
       </div>
       {/* {Children} */}
       {children}
        </div>

        </div>


      </body>
    </html>
  );
}