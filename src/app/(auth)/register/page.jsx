 "use client";
import { useState, useEffect } from "react";
import { X } from "lucide-react";
 import { useRouter } from "next/navigation"; 
export default function RegisterModal({ close }) {
  
    const router  = useRouter();
      const [users, setUsers] = useState([]);
      const [ name , setName ] = useState("");
      const [ email, setEmail ] = useState("");
      const [ password, setPassword ] = useState("");
      const [ error, setError ] = useState("")
 
  // GET users
  const fetchUsers = async () => {
    const res = await fetch("/api/users");
    const data = await res.json();
    setUsers(data);
  };

  // POST user
  const addUser = async (e) => {
  e.preventDefault();
    try {
   const res = await fetch("/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: name,
      email: email,
      password: password,
     }),
  });
  if(!res.ok){
    const data = await res.json();
    return setError(data.message);
  }
      router.push("/admin")


  fetchUsers();
  setEmail("");
  setPassword("");
  setName("");
  // setError("")
      
    } catch (err) {
      setError(err.message)
    }
  
};

  useEffect(() => {
    fetchUsers();
  }, []);
 

  return (
    <div   
    className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      
      <div className="bg-amber-100-300/60 backdrop-blur-xs flex flex-col gap-4 p-6 rounded-xl w-80 relative">

        <button
          onClick={close}
          className="absolute top-2 right-2 hover:bg-red-500 hover:text-white "
        >
          <X size={20}/>
        </button>

         <form action="" onSubmit={addUser} className="flex flex-col gap-4" >  
        <div>
        <input 
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Username"
          className="input text-white border-b-2 border-black "
        />
        </div>
        <div> 
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="input text-white border-b-2 border-black "
        />
       </div>

       <div> 
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className=" input text-white border-b-2 border-black "
        />
       </div>
         
       <div className="text-center" > 
        <button 
        className="bg-green-500/40 hover:bg-green-500 px-5 py-2  rounded">
          Sign-up
        </button>
        </div>
        { error && <span className="text-white text-xs " >{error}</span> }
        </form>
         

        <br />
        
      </div>
    </div>
  );
}




 