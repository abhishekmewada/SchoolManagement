import {   AmpersandIcon, Bell, Book, BookCopyIcon,Calendar, ClipboardList, GraduationCap, Home, Info, LogOut, MessageCircle, Phone, Settings, ShoppingCart, User, UserCog, Users, } from "lucide-react";
import Link from "next/link";

 const menuItems = [
    {
        title: "MENU",
        items: [  
          {
    icon:   <Home  size={20} /> ,
    label: "Home",
    href: "/",
    visible: ["admin", "teacher", "student", "parent"],
  },
  {
    icon:   <AmpersandIcon  size={20} /> ,
    label: "Admin",
    href: "/admin",
    visible: ["admin", "teacher", "student", "parent"],
  },
  {
    icon:  <GraduationCap size={20}/> ,
    label: "Teachers",
    href: "/teacher",
    visible: ["admin"],
  },
  {
    icon: <Users size={20} />,
    label: "Students",
    href: "/student",
    visible: ["admin", "teacher"],
  },
  {
    icon: <Info size={20} /> ,
    label: "Parents",
    href: "/parent",
     visible: ["admin", "parent"],

  },
  {
    icon:  <Book size={20}/> ,
    label: "Classes",
    href: "/",
        visible: ["admin", "teacher"],

 
  },
  {
    icon:  <BookCopyIcon size={20} /> ,
    label: "Lessons",
    href: "/",
        visible: ["admin", "teacher", "student", "parent"],

  },
  {
    icon:  <ClipboardList size={20} /> ,
    label: "Exams",
    href: "/",
        visible: ["admin", "teacher", "student", "parent"],

  },
  {
    icon:  <Calendar size={20} /> ,
    label: "Attendence",
    href: "/",
        visible: ["admin", "teacher", "student", "parent"],

  },
  {
    icon:  <Bell size={20} /> ,
    label: "Events",
    href: "/",
        visible: ["admin", "teacher", "student", "parent"],

  },
  {
    icon:  <MessageCircle size={20} /> ,
    label: "Messages",
    href: "/",
        visible: ["admin", "teacher", "student", "parent"],

  },
   {
    icon:  <Bell size={20} /> ,
    label: "Announcements",
    href: "/",
    visible: ["admin", "teacher", "student", "parent"],

  },
  ],
    },

    {
      title : "OTHER",
      items: [
        {
    icon:  <UserCog size={20} /> ,
    label: "Profile",
    href: "/",
    visible: ["admin", "teacher", "student", "parent"],

        },
        {
    icon:  <Settings size={20} /> ,
    label: "Settings",
    href: "/",
        visible: ["admin"],

        },
        {
    icon:  <LogOut size={20} /> ,
    label: "Logout",
    href: "/",
        visible: ["admin", "teacher", "student", "parent"],

        },
      ]
    }
];


import React from 'react'

 const Menu = () => {
  const userRole = "admin";
  console.log("Role", userRole);

  return (
    <div className="mt-5 mx-3" >
   <div>
    
      {menuItems.map(section => (
        <div key={section.title} className="text-sm font-bold mb-2" >
          <p> { section.title }</p>

           {section.items?.filter(item => item.visible?.includes(userRole)).map(item => (
            <Link key={item.label} href={item.href} >
            <div className="flex items-center gap-2 mb-3" >
              <div>{item.icon}</div>
              <p>{item.label}</p>
            </div>
            </Link>
           ))  }
        </div>
      ))}
       
        {/* {menuItems.map((i) =>(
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
        ))} */}
        </div>

        
    </div>
  )
}

export default Menu;
