'use client'
import React from "react";
import { Icon } from "@iconify/react";

export default function About() {
  return (
    <div className="relative mt-12">

      {/*R1 */}
      <div className="relative">
        {/* Gradient for R1 only */}
        <div className="absolute inset-0 
                        bg-gradient-to-b from-transparent to-[#0B1D26]
                        pointer-events-none" />

        <div className="relative  z-10 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8 px-4">
          <div className="text-white w-64 flex flex-wrap">
            <div className="flex uppercase tracking-[0.3em] text-sm text-yellow-400">
              <Icon icon="vaadin:line-h" className="h-5 w-8" />
              <p>Get Start</p>
            </div>


            <div className="relative">
  {/* 01 */}
  <p className="absolute top-0 left-0 text-6xl  font-bold text-white opacity-40">
    01
  </p>

  {/* Text on top */}
  <div className="relative z-10">
    <h1 className="text-sm md:text-xl font-semibold">What level of hiker are you?</h1>
    <p className="mt-4">
      Discover your hacker level. From beginner to expert, we’ll help you level up.
    </p>
  </div>
</div>

          </div>

          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSToQ65gZva3wGV64RM7DmhYBet6Xs8_Jpq4A&s"
            alt="img"
            className="object-cover"
          />
        </div>
      </div>

      {/*bg-[#0B1D26]*/}
      <div className="bg-[#0B1D26]">

        {/* R2 */}
        <div className="max-w-6xl pt-24 mx-auto flex flex-col md:flex-row items-center justify-center gap-8 px-4">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDdjNBuAZ-c1a_nhVaXuimz6GgmOmSMucYuA&s"
            alt="img"
            className="object-cover"
          />

         <div className="relative text-white w-64 flex flex-wrap">
  {/* 01 background */}
  <p className="absolute top-0 left-0 text-6xl font-bold text-white opacity-20">
    02
  </p>

  {/* Text content */}
  <div className="relative z-10">
    <div className="flex uppercase tracking-[0.3em] text-sm text-yellow-400">
      <Icon icon="vaadin:line-h" className="h-5 w-8" />
      <p>Get Start</p>
    </div>

    <h1 className="text-sm md:text-xl font-semibold mt-4">
      Picking the right hacking gear.
    </h1>

    <p className="mt-4">
      Picking the right hacking gear is essential for cybersecurity.
    </p>
  </div>
</div>

        </div>

        {/* R3 */}
        <div className="max-w-6xl mt-24 pb-24 mx-auto flex flex-col md:flex-row items-center justify-center gap-8 px-4">
         <div className="relative text-white w-64 flex flex-wrap">
  {/* 01 background */}
  <p className="absolute top-0 left-0 text-6xl font-bold text-white opacity-20">
    03
  </p>

  {/* Text content */}
  <div className="relative z-10">
    <div className="flex uppercase tracking-[0.3em] text-sm text-yellow-400">
      <Icon icon="vaadin:line-h" className="h-5 w-8" />
      <p>Get Start</p>
    </div>

    <h1 className="text-sm md:text-xl  font-semibold mt-4">
      Understand Your Map & Training
    </h1>

    <p className="mt-4 ">
      Understanding your map and training is the foundation of success.
    </p>
  </div>
</div>


          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTixGt10CXFdcJ9UacKDGqgyu0DhnHPvBP9dw&s"
            alt="img"
            className=" object-cover"
          />
        </div>
      </div>
    </div>
  );
}
