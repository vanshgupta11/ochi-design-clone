import { easeInOut, motion } from 'framer-motion';
import React, { useState } from 'react'

function Featured() {
    const [isHovering_one, setHovering_one] = useState(false);
    const [isHovering_two, setHovering_two] = useState(false);
    const [isHovering_three, setHovering_three] = useState(false);
    const [isHovering_four, setHovering_four] = useState(false);
    
  return (
    <div className='w-full py-20'>
     <div className='w-full px-20 border-b-[1px] pb-20 border-zinc-400'>
        <h1 className='text-5xl'>Featured projects</h1>
     </div>
        <div className='px-20'>
            <div className="cards w-full flex gap-6 mt-10">
                
                <div onMouseEnter={()=> setHovering_one(true)} onMouseLeave={()=> setHovering_one(false)} className="card relative w-1/2 h-[75vh] ">
                        <h1 className='absolute flex overflow-hidden left-full -translate-x-1/2 top-1/2 -translate-y-1/2 text-8xl z-10 text-[#CDEA68] font-bold '>
                        {"SCIENCELABS".split("").map((item,index)=>(
                            <motion.span initial={{y:"100%"}} animate={isHovering_one? {y:"0"} : {y:"100%"}} transition={{ease:[0.16, 1, 0.3, 1],delay:index*0.06}} className='inline-block' key={index}>{item}</motion.span>
                        ))}
                        </h1>
                        <div className='w-full h-full rounded-xl bg-amber-950 overflow-hidden'>
                                <img className='h-full w-full bg-cover' src="https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-1326x1101.png" alt="" />
                        </div>
                </div>
                <div className="card w-1/2 h-[75vh] relative" onMouseEnter={()=> setHovering_two(true)} onMouseLeave={()=> setHovering_two(false)}>
                        <h1 className='absolute flex overflow-hidden right-full translate-x-1/2 top-1/2 -translate-y-1/2 text-8xl z-10 text-[#CDEA68] font-bold'>
                        {"FYDE".split("").map((item,index)=>(
                         <motion.span initial={{y:"100%"}} animate={isHovering_two? {y:"0"} : {y:"100%"}} transition={{ease:[0.16, 1, 0.3, 1],delay:index*0.06}} className='inline-block' key={index}>{item}</motion.span>

                        ))}
                        </h1>

                        <div className='w-full h-full rounded-xl bg-amber-950 overflow-hidden'>
                                <img className='h-full w-full bg-cover' src="https://ochi.design/wp-content/uploads/2025/08/Med_Website_0.png" alt="" />
                        </div>
                </div>
            </div>
        </div>

                    <div className="w-full h-[10vh] border-b-2 border-zinc-400 mb-20"></div>


         <div className='px-20'>
            <div className="cards w-full flex gap-6 mt-10">
                        
                <div onMouseEnter={()=> setHovering_three(true)} onMouseLeave={()=> setHovering_three(false)} className="card relative w-1/2 h-[75vh] ">
                        <h1 className='absolute flex overflow-hidden left-full -translate-x-1/2 top-1/2 -translate-y-1/2 text-8xl z-10 text-[#CDEA68] font-bold'>
                        {"MATTHORN".split("").map((item,index)=>(
                            <motion.span initial={{y:"100%"}} animate={isHovering_three? {y:"0"} : {y:"100%"}} transition={{ease:[0.16, 1, 0.3, 1],delay:index*0.06}} className='inline-block' key={index}>{item}</motion.span>
                        ))}
                        </h1>
                        <div className='w-full h-full rounded-xl bg-amber-950 overflow-hidden'>
                                <img className='h-full w-full bg-cover' src="https://ochi.design/wp-content/uploads/2024/08/Frame-481692-1-1326x1101.png" alt="" />
                        </div>
                </div>
                
                <div className="card w-1/2 h-[75vh] relative" onMouseEnter={()=> setHovering_four(true)} onMouseLeave={()=> setHovering_four(false)}>
                        <h1 className='absolute flex overflow-hidden right-full translate-x-1/2 top-1/2 -translate-y-1/2 text-8xl z-10 text-[#CDEA68] font-bold'>
                        {"VISE".split("").map((item,index)=>(
                         <motion.span initial={{y:"100%"}} animate={isHovering_four? {y:"0"} : {y:"100%"}} transition={{ease:[0.16, 1, 0.3, 1],delay:index*0.06}} className='inline-block' key={index}>{item}</motion.span>

                        ))}
                        </h1>

                        <div className='w-full h-full rounded-xl bg-amber-950 overflow-hidden'>
                                <img className='h-full w-full bg-cover' src="https://ochi.design/wp-content/uploads/2025/02/Vise_Front-1-1326x1101.png" alt="" />
                        </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Featured