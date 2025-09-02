import { motion } from 'framer-motion';
import React from 'react'
import { FaArrowUpLong } from "react-icons/fa6";


function LandingPage() {
    
  return (
    <div className='w-full h-screen bg-[#f1f1f1] pt-1' data-scroll data-scroll-section data-scroll-speed="-.3">
        <div className="textStructure mt-40 px-20"  >
            {['we create','eye opening','presentations'].map((item , index)=>
             <div className="masker">
                <div className='w-fit flex '>
                      {index === 1 && (<motion.div initial={{width:0}} animate={{width:"8vw"}} transition={{ease:[0.76, 0, 0.24, 1],duration:1,delay:0.5 }} className='w-[8vw] h-[5vw] relative top-3.5 bg-red-800 rounded-[5px]'></motion.div>)}
                   <h1 key={index} className='text-[7vw] leading-[6.5vw] tracking-tighter font-semibold uppercase'>{item}</h1>
                </div>
            </div>

            )}
           
            
        </div>
        <div className='border-t-[1px] border-zinc-400 mt-26 flex justify-between items-center py-5 px-20'>
            {['Presentation and storytelling agency','For innovation teams and global brands'].map((item,index)=>
            <p key={index} className='text-md font-light tracking-tight leading-none'>{item}</p>
            )}
            <div className="start flex items-center gap-5">
                <div className='px-5 py-2 border-[1px] rounded-full  border-zinc-800 font-light tracking-tight leading-none text-md'>START THE PROJECT</div>
                <div className='h-10 w-10 border-[1px] flex items-center justify-center rounded-full  border-zinc-800'>
                    <span className='rotate-[45deg] font-light'><FaArrowUpLong /></span></div>
            </div>
            
        </div> 
        
    </div>
  )
}

export default LandingPage