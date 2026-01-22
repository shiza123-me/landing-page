'use client'
import React from "react"

export default function Footer(){
    return(
        <div className="bg-[#0B1D26] text-white py-10">

            <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:justify-between gap-10 px-4">

                {/*R1*/}
                <div className="w-full md:w-1/3">
                    <p className="text-xl font-bold">MNTN</p>
                    <p className="text-sm mt-2">Get Out yhere and discover there next</p>
                    <p className="text-sm">Slop Mountains & Destinations</p>
                </div>

                {/*R2*/}
                <div className="w-full md:w-1/3">
                    <p className="text-yellow-500 font-semibold">More on blogs</p>
                    <p className="mt-2">About MNTN</p>
                    <p>Contributions & Writer</p>
                    <p>Terms & Policies</p>
                    <p>Write For Us</p>
                    <p>Contact Us</p>
                </div>

                {/*R3*/}
                <div className="w-full md:w-1/3">
                    <p className="text-yellow-500 font-semibold">More on MNTN</p>
                    <p className="mt-2">The Teams</p>
                    <p>Jobs</p>
                    <p>Press</p>
                </div>

            </div>

        </div>
    )
}
