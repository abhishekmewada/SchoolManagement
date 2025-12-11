import {   BookAIcon, BookOpenCheck, ExpandIcon, Home, Info, LucideSunSnow, Phone, ShoppingCart, User, } from "lucide-react";
import Link from "next/link";

 const menuItems = [
    {
        title: "MENU",
        items: [  
  {
    icon:   <Home  size={20} /> ,
    label: "Home",
    href: "/",
  },
  {
    icon:  <BookAIcon size={20}/> ,
    label: "Teachers",
    href: "/teacher",
  },
  {
    icon: <ShoppingCart size={20} />,
    label: "Students",
    href: "/student",
  },
  {
    icon: <Info size={20} /> ,
    label: "Parents",
    href: "/parent",
  },
  {
    icon:  <BookOpenCheck size={20}/> ,
    label: "Classes",
    href: "/",
  },
  {
    icon:  <LucideSunSnow size={20} /> ,
    label: "Lessons",
    href: "/",
  },
  {
    icon:  <ExpandIcon size={20} /> ,
    label: "Exams",
    href: "/",
  },
  {
    icon:  <Phone size={20} /> ,
    label: "Attendence",
    href: "/",
  },
  {
    icon:  <Phone size={20} /> ,
    label: "Events",
    href: "/",
  },
  {
    icon:  <Phone size={20} /> ,
    label: "Messages",
    href: "/",
  },
   {
    icon:  <Phone size={20} /> ,
    label: "Announcements",
    href: "/",
  },
  ],
    },

    {
      title : "OTHER",
      items: [
        {
    icon:  <Phone size={20} /> ,
    label: "Profile",
    href: "/",
        },
        {
    icon:  <Phone size={20} /> ,
    label: "Settings",
    href: "/",
        },
        {
    icon:  <Phone size={20} /> ,
    label: "Logout",
    href: "/",
        },
      ]
    }
];



import React from 'react'

 const Menu = () => {
  return (
    <div className="mt-5 mx-3" >
   <div> 
        {menuItems.map((i) =>(
            <div key={i.title} >
                <span> {i.title} </span>
                <div className="mt-3" > 
                {i.items.map((item) =>(
                    <Link href={item.href} key={item.label} 
                    className="flex gap-6 my-3 lg:my-2  justify-center lg:justify-start " >
                          {item.icon }
                          <span className="hidden lg:block" > {item.label}  </span>  
                </Link>
                ))}
                </div>
            </div>
        ))}
        </div>

        
    </div>
  )
}

export default Menu;
