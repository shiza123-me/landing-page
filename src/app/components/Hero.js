'use client'
import React from "react";
import { Icon } from "@iconify/react";
export default function Hero() {
  return (
    <section
      className="relative z-10 flex flex-col justify-center text-center items-center
                 px-10 md:px-20 min-h-[calc(100vh-80px)] text-white"
    >
      <div className=" flex  uppercase tracking-[0.3em] text-sm text-yellow-400">
       <Icon icon="vaadin:line-h" className="h-5 w-8"/>
        <p>A Hiking Guide</p>
      </div>

      <h2 className=" mt-6 text-2xl md:text-5xl font-bold leading-tight max-w-2xl">
        Be Prepared For The Mountains And Beyond!
      </h2>

      <button className="mt-8 flex items-center gap-2 text-sm">
        Scroll down
        <span className="text-lg">↓</span>
      </button>
    </section>
  );
}
