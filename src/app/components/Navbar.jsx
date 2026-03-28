"use client"
import { AuthContext } from '@/context/AuthContext'
import { MessageCircle, Bell , PersonStanding, Search } from 'lucide-react'
 import React, { useContext } from 'react'
import { useAuth } from '@/context/AuthContext'

 const Navbar = () => {
       const {user, role, isAdmin, logout} = useAuth()
       console.log("useeeer------", user);
       console.log("role---------", role);
       console.log("isAdmin------", isAdmin);
       
       
       
       

  return (
    <div className='flex items-center  bg-blue-200/15 shadow-xl backdrop-blur-md -z-50   justify-between p-4 ' >

{/* Search bar */}
<div className='hidden md:flex gap-3 items-center text-xs rounded-full ring-[1.5px] bg-white ring-gray-300 px-2 py-1' >
 <span className='cursor-pointer' > <Search size={20}/> </span>
 <input  className='outline-none w-[200px] p-1 bg-transparent text-sm' type="text" placeholder='Search ...' />
</div>

{/* icons and users */}
<div className=' flex w-full justify-end  ' >
<div className='flex gap-6 items-center   ' >
    
    <div className='flex gap-4 ' > 
       <span>  <MessageCircle size={20} /> </span>
       <span> <Bell size={20} />
            <div className='relative -top-8 -right-3   w-5 h-5  justify-center bg-purple-500 text-center text-white rounded-full text-xs ' >3</div>
        </span> 
     </div>
     <div  className='flex gap-3' > 
    <div className=' flex flex-col' >
        <span className='text-xs leading-3 font-medium' >Abhishek Mewada</span>
         <span className='text-[10px] text-gray-500 text-right font-semibold ' >Admin </span>
    </div>

          <span  > <PersonStanding size={20}/> </span>

    </div>
 
     

</div>
</div>
    </div>
  )
}

export default Navbar;
