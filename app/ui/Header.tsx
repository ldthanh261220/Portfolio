"use client";
import React, { useState,useEffect } from "react";
import { Rocket, User, Code, FolderKanban, Mail } from "lucide-react";

export default function Header(){
    const menuItems = [
        { label: "Welcome", href: "#welcome",icon: <Rocket size={24}/> },
        { label: "About", href: "#about",icon: <User size={24}/> },
        { label: "Skill", href: "#skill" ,icon: <Code size={24}/>},
        { label: "Project", href: "#project",icon: <FolderKanban size={24}/> },
        { label: "Contact", href: "#contact" ,icon: <Mail size={24}/>},
    ];
    const [active,setActive]=useState(menuItems[0].href);
    useEffect(() => {
        const handleScroll = () => {
          menuItems.forEach((item) => {
            const section = document.querySelector(item.href);
            if (section) {
              const top = section.getBoundingClientRect().top;
              const offset = window.innerHeight / 2; // vị trí trung tâm
              if (top <= offset && top + section.clientHeight > offset) {
                setActive(item.href);
              }
            }
          });
        };
    
        window.addEventListener("scroll", handleScroll);
        handleScroll(); // check ngay lần đầu
        return () => window.removeEventListener("scroll", handleScroll);
      }, []);
    return (
        <header className="fixed top-0 left-0 w-full bg-transparent text-white z-50 shadow-md">
          <nav className="container mx-auto flex justify-between items-center py-4 px-6">
            {/* Logo / Name */}
            <div className="text-4xl font-bold tracking-wide hover:text-blue-400 cursor-pointer duration-200">
              MyPortfolio
            </div>
    
            {/* Menu */}
            <ul className="flex space-x-8">
              {menuItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={()=>setActive(item.href)}
                    className={`group relative flex gap-2 items-center text-2xl font-medium transition-colors duration-200
                                  hover:text-cyan-400
                                  ${active===item.href?"text-cyan-400":"text-white"}
                                  `}
                  >
                    {item.icon}
                    {item.label}
                    <span
                        className={`
                            absolute bottom-[-8px] left-0 h-1 rounded bg-cyan-400 transition-all duration-300
                            ${active === item.href ? "w-full" : "w-0"}
                            group-hover:w-full
                        `}
                        />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </header>
      );
}