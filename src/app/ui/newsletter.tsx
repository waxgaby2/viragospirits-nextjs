'use client'

import { useState } from "react";

export function StayInLoop() {
  const [email, setEmail] = useState("");

  return (
    <section className={`w-full relative 
      text-sm lg:text-md pt-20 text-black
     py-24 px-6 overflow-hidden`}>

      <div className="absolute inset-0" />

      <div className={`relative z-10
      mx-auto flex flex-col lg:flex-row
      justify-center items-center lg:justify-evenly
         text-center`}>
<div className={`lg:w-1/2`}>
        <h2 className="text-4xl md:text-5xl font-serif mb-4">
          Stay in the Loop
        </h2>

        <p className=" mb-10 text-md lg:text-lg">
          Be the first to hear about new releases, exclusive tastings, and curated events from the distillery.
        </p>
</div>
        <div className={`flex
        text-sm lg:text-md max-md:w-screen
        items-center max-md:flex-col
        gap-2 justify-center`}>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`w-[95vw] md:w-[65vw] lg:w-[350px] px-5 py-4 rounded-md 
            bg-black/80 text-center lg:text-left
            placeholder-white/80 text-white/80 text-sm lg:text-lg 
            shadow-[0_0_4px_2px_rgba(0,0,0,0.5)]
            active:scale-95 
            focus:outline-none focus:border-red-700/80
            transition-all`}
          />

          <button
            className={`px-8 py-4 bg-red-800/90 hover:bg-red-700
            text-white font-semibold rounded-md
        text-sm cursor-pointer active:scale-95 lg:text-lg
            shadow-[0_0_10px_2px_rgba(0,0,0,0.5)]
            transition-all duration-300 ease-in-out`}
          >
            Join the Circle
          </button>

        </div>

       

      </div>
    </section>
  );
}