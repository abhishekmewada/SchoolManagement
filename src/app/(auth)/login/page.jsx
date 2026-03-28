 "use client";
 import { X } from "lucide-react";
 import { useRouter } from "next/navigation";
  import { useState } from "react";
  import { useAuth } from "@/context/AuthContext";
import { NextResponse } from "next/server";
 
 export default function LoginModal({ close }) {
   const router = useRouter();
  const {login} = useAuth();
 
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
  alert("Please fill all fields");
  return;
}
    try {
     const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify( form ),
        credentials: "include",
      });

      const data = await res.json();
      console.log( "data----------", data);
      if (!res.ok) {
        alert(data.message || "Login failed");
        return;
      }
      login(data);
      setForm({
  email: "",
  password: "",
});
           //  redirect
      router.push("/admin");

    } catch (error) {
      console.log(error);
    }
  };
  
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
      //  onClick={close} 
       >
      
      <div className="bg-amber-100-300/60 backdrop-blur-xs flex flex-col gap-4 p-6 rounded-xl w-80 relative">

        <button
          onClick={close}
          // onClick={(e)=> e.stopPropagation()}
          className="absolute top-2 right-2 hover:bg-red-500 hover:text-white "  
        >
          <X size={20}/>
        </button>
         
         <form onSubmit={handleSubmit} className=" flex flex-col gap-4 " >
          <div>
            <input className="input text-white border-b-2 border-black "
                    name="email"
                    autoComplete="email"
                     placeholder="Enter your Email"
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                  />
          </div>
       
      <div>
        <input  className="input  text-white border-b-2 border-black"
                name="password"
                type="password"
                autoComplete="current-password"
                 placeholder="enter your Password"
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
              />
      </div>
       
      <div className="text-center" >
              <button   type="submit" className="bg-blue-500/40 px-5 py-2 hover:bg-blue-500 rounded" >Login</button>
        
      </div>
     </form>
       </div>
    </div>
  );
}







 
 
 