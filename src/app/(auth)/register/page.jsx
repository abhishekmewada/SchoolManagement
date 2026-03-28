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
      // const [role, setRole ] = useState("");

  // GET users
  const fetchUsers = async () => {
    const res = await fetch("/api/users");
    const data = await res.json();
    setUsers(data);
  };

  // POST user
  const addUser = async () => {

    try {
   const res = await fetch("/api/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: name,
      email: email,
      password: password,
      role: "student", // ya dynamic kar sakta hai      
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
      
      <div className="bg-white p-6 rounded-xl w-80 relative">

        <button
          onClick={close}
          className="absolute top-2 right-2"
        >
          <X size={20}/>
        </button>

        <h2 className="text-xl mb-4">Sign-up</h2>
        <form action="" onSubmit={addUser} >  

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Username"
          className="border w-full p-2 mb-3"
        />

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="border w-full p-2 mb-3"
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="border w-full p-2 mb-3"
        />

        <select onChange={(e) => setRole(e.target.value)}>
  <option value="student">Student</option>
  <option value="teacher">Teacher</option>
  <option value="admin">Admin</option>
</select>

        <button 
        className="bg-blue-500 text-white w-full py-2 rounded">
          Sign-up
        </button>
        { error && <span>{error}</span> }
        </form>
         

        <br />
        
      </div>
    </div>
  );
}




 