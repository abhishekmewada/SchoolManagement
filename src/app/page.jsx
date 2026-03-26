"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import LoginModal from "./(auth)/login/page";
import RegisterModal from "./(auth)/register/page";
 
export default function Home() {
  const router = useRouter();1
  const[ login, setLogin] = useState(false);
  const [ register, setRegister ] = useState(false);


  return (
    <div className= "h-screen w-full flex flex-col justify-center items-center bg-[url('/pexels-droosmo-2982449.jpg')] bg-cover bg-center ">

      <div className=" backdrop-blur-xs bg-white/10 border border-white/20 p-10 rounded-xl text-center text-white">
        <h1 className="text-4xl font-bold mb-4">
          Wellcome to School  
        </h1>

        <p className="mb-6">
          Manage students, teachers & classes easily 
        </p>

        <div className="flex gap-4 justify-center">
          <button
          onClick={() => setLogin(true)}
            // onClick={() => router.push("/login")}
            className="bg-blue-500/40 px-5 py-2 hover:bg-blue-500 rounded"
          >
            Login
          </button>

          <button
          onClick={()=> setRegister(true)}
            // onClick={() => router.push("/register")}
            className="bg-green-500/40 hover:bg-green-500 px-5 py-2 rounded"
          >
            Register
          </button>
        </div>
      </div>
      { login && <LoginModal close={() => setLogin(false)}  />  }
      { register && <RegisterModal close={() => setRegister(false)} /> }
    </div>
  );
}  