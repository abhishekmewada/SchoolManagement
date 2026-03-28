 "use client";
 import { X } from "lucide-react";
 import { useRouter } from "next/navigation";
 import { useDispatch } from "react-redux";
 import { useState } from "react";
 import { loginSuccess } from "@/store/feature/authSlice";

 export default function LoginModal({ close }) {
 const dispatch = useDispatch()
  const router = useRouter();

    const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  const handleLogin = async () => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email : email ,
                             password: password,
                             role : role,
                            }),
      });

      const data = await res.json();

      if (!email || !password) {
  alert("Please fill all fields");
  return;
}

      if (!res.ok) {
        alert(data.message || "Login failed");
        return;
      }

      //  Redux me store
      dispatch(
        loginSuccess({
          user: data.user,
          role: data.user.role,
        })
      );

      //  (optional) localStorage
      localStorage.setItem("token", data.token);
      // localStorage.setItem("role", data.user.role);

      //  redirect
      router.push("/dashboard");

    } catch (error) {
      console.log(error);
    }
  };
  
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
      //  onClick={close} 
       >
      
      <div className="bg-white flex flex-col gap-3 p-6 rounded-xl w-80 relative">

        <button
          onClick={close}
          // onClick={(e)=> e.stopPropagation()}
          className="absolute top-2 right-2"
        >
          <X size={20}/>
        </button>
         <h2 className="text-xl mb-4">Login</h2>

        <input
        id="email"
        name="email"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e)=> setEmail(e.target.value)}
          autoComplete="email"
          className="border w-full p-2 mb-3"
        />

        <input
        id="password"
        name="password"
          type="password"
          placeholder="Password"
          value={password}
          autoComplete="current-password"
          onChange={(e) => setPassword(e.target.value)}
          className="border w-full p-2 mb-3"
        />

  <select onChange={(e) => setRole(e.target.value)}>
  <option value="student">Student</option>
  <option value="teacher">Teacher</option>
  <option value="admin">Admin</option>
</select>
<br />


        <button
        // onClick={()=> router.push("/src/app/layout.jsx")  }
        onClick={handleLogin}
         className="bg-blue-500 text-white w-full py-2 rounded">
          Login
        </button>
       </div>
    </div>
  );
}







 
 
 