'use client'
import React from "react";
import { Icon } from "@iconify/react";
import Link from "next/link";
export default function Navbar() {
  return (
    <nav className="relative z-10 flex items-center justify-between 
                    px-10 md:px-20 py-6 text-white">
      
      <h1 className="text-xl font-bold tracking-widest">MNTN</h1>

      <ul className="hidden md:flex gap-10 text-[18px]">
      <li className="cursor-pointer hover:text-gray-300">
        <Link href="/">Equipment</Link>
      </li>
      <li className="cursor-pointer hover:text-gray-300">
        <Link href="/">About</Link>
      </li>
      <li className="cursor-pointer hover:text-gray-300">
        <Link href="/">Blog</Link>
      </li>
    </ul>
<div className="flex">
    <Icon icon="openmoji:circled-human-figure" className="w-6 h-6"/>
        <p className="text-sm">Account</p>
</div>
    </nav>
  );
}
