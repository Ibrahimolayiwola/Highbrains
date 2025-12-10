"use client";

import { useState } from "react";
import Link from "next/link";
import { IoMdArrowDropright } from "react-icons/io";
import Image from "next/image"



const Header = () => {
  const navs = [
    {
      name: "Home",
      link: "/",
    },
    {
      name: "About",
      link: "#about",
    },
    {
      name: "Portfolio",
      link: "#portfolio",
    },
  ];
  
  const [toggleMenu, setToggleMenu] = useState(false);
  return (
    <header className="sticky w-full top-0 left-0 z-10 bg-white shadow-sm font-ubuntu">
      <div className="max-w-7xl mx-auto flex justify-between items-center h-20 px-4 ">
        {/* KNL logo  */}
        {/* <div className="text-2xl font-bold text-purple-600">HighBrains</div> */}
        <div><Image src="/brand-logo2.png" alt="highbrains logo" width={200} height={40}/></div>
        {/* Desktop navigation  */}
      
          <ul className="flex gap-16 text-slate-800  items-center max-md:hidden pr-10">
            {
              navs.map(({name, link}, i) => (
                <li key={i} className="text-[1.15rem] font-semibold hover:border-b-2 hover:border-b-accent"><Link href={link}>{name}</Link></li>
              ))
            }
          </ul>
        <button className="px-6 py-2 rounded-lg bg-accent text-white/90 max-md:hidden">
          Get in touch
        </button>

        {/* mobile menu button  */}
        <button
      onClick={() => setToggleMenu(!toggleMenu)}
      className="flex flex-col gap-1.5 md:hidden"
    >
      {/* Line 1 */}
      <span
        className={`h-[3px] w-7 bg-accent rounded transition-all duration-300
        ${toggleMenu ? "rotate-45 translate-y-[9px]" : ""}
      `}
      />

      {/* Line 2 */}
      <span
        className={`h-[3px] w-5 bg-accent rounded transition-all duration-300
        ${toggleMenu ? "opacity-0" : ""}
      `}
      />

      {/* Line 3 */}
      <span
        className={`h-[3px] w-7 bg-accent rounded transition-all duration-300
        ${toggleMenu ? "-rotate-45 -translate-y-[9px]" : ""}
      `}
      />
    </button>
      </div>
      {/* mobile navigation  */}
      {/* {toggleMenu && (
        <div
          className="fixed inset-0 bg-black/50 md:hidden"
          onClick={() => setToggleMenu(false)}
        ></div>
      )} */}
      <div className={`fixed inset-0 right-0 top-20 h-full bg-inherit text-black/90 transition-transform ease-out duration-300  md:hidden ${toggleMenu ? 'translate-x-0': 'translate-x-full'}`}>
        <ul className="w-[60%] mx-auto h-full space-y-8 gap-8 text-xl font-bold mt-20">
          {navs.map(({ name, link }, i) => (
            <li key={i} className="flex justify-center gap-4 items-center">
              <Link href={link}>{name}</Link>
              <IoMdArrowDropright />
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Header;
