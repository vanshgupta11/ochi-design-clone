import React from 'react'
import {motion} from "framer-motion"
function Marquee() {
  return (
    
    <div className='w-full  bg-[#004D43] py-15 rounded-t-3xl'data-scroll data-scroll-section data-scroll-speed="0.09">
        <div className="text border-t-2 border-b-2 border-zinc-400 flex whitespace-nowrap  overflow-hidden tracking-tight">
            <motion.h1 initial={{x:0}} animate={{x:"-100%"}} transition={{ease:"linear", repeat:Infinity,duration:7}}  className='text-[16vw] leading-none font-semibold uppercase pt-8 pb-8 text-white pr-10'>We are ochi</motion.h1>
            <motion.h1 initial={{x:0}} animate={{x:"-100%"}} transition={{ease:"linear", repeat:Infinity,duration:7}} className='text-[16vw] leading-none font-semibold uppercase pt-8 pb-8 text-white pr-10' >We are ochi</motion.h1>
        </div>
    </div>
  )
}

export default Marquee