import React from 'react'

function About() {
  return (
    <div className='w-full  bg-[#CDEA68] text-black rounded-t-2xl p-20 ' data-scroll data-scroll-section data-scroll-speed="-0.2">
       <div className='w-[75vw] '>
         <h1 className='text-[3.4vw] leading-[4vw] tracking-tighter text-left'>
            We craft category-defining presentations, brand 
            identities, and digital experiences that <span className='underline'>drive funding</span>, <span className='underline'>sales</span> ,and <span className='underline'>market leadership</span> .
         </h1>
        </div>
         <div className=' w-full mt-20 border-t-[1px] flex gap-5 border-zinc-400'>
          <div className='w-1/2 pt-10'>
            <h1 className='text-7xl '>Our approach:</h1>
            <button className='px-10 py-6 mt-10 bg-zinc-900 rounded-full text-white uppercase flex gap-10 items-center'>Read More
              <div className='w-2 h-2 rounded-full bg-zinc-100'></div>
            </button>
          </div>
          <div className='w-1/2 h-[70vh] bg-cover rounded-3xl mt-10 bg-[url(https://ochi.design/wp-content/uploads/2022/05/Homepage-Photo-1326x939.jpg)] object-cover'></div>
         </div>
    </div>
    
  )
}

export default About
