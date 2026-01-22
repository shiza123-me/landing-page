'use client'
import React from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";

export default function Home() {
  return (
    <header
  className="relative min-h-screen bg-[url('https://images.unsplash.com/photo-1501785888041-af3ef285b470')] 
  bg-cover bg-center bg-no-repeat"
>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <Navbar />
      <Hero />

     {/* About with extended gradient */}
<div className="relative">

  {/* Extended gradient overlay */}
  <div
    className="absolute inset-x-0 
               pointer-events-none z-0"
  />

  {/* About content */}
  <div className="relative z-10">
    <About />
  </div>

</div>

    </header>
  );
}
