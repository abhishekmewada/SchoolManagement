"use client";
 import { menuConfig } from "@/utils/menuConfig";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
 
const Sidebar = () => {
  const { user } = useAuth();

  const menu = menuConfig[user?.role] || [];

  return (
    <div className="p-4">
      <h2 className="font-bold mb-4">{user?.role} Panel</h2>

      {menu.map((item, index) => (
        <Link key={index} href={item.path}>
          <p className="mb-2 cursor-pointer">{item.name}</p>
        </Link>
      ))}
    </div>
  );
};

export default Sidebar;