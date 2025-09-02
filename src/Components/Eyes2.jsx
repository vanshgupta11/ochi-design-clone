import React, { useEffect, useState , useRef} from 'react'
import Footer from './Footer'
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Eyes2() {
 
 
      const [rotate,setRotate] = useState(0);
      useEffect(()=>{
        window.addEventListener('mousemove',(e)=>{
          let mousex = e.clientX;
          let mousey = e.clientY;
    
          let deltax = mousex - window.innerWidth/2;
          let deltay = mousey - window.innerHeight/2;
          var angle = Math.atan2(deltay,deltax) * (180/Math.PI)
          setRotate(angle-180);
        })
      })
  return (
    <div className=' bg-[#CDEA68]   ' data-scroll data-scroll-container  >
      <div className='relative' >
        <div className='w-full h-screen flex  flex-col items-center justify-center '  >
            <h1 className='text-9xl uppercase leading-none tracking-tighter font-semibold'>Ready</h1>
                   <h1 className='text-9xl uppercase leading-none tracking-tighter font-semibold'> to start</h1>
                    <h1 className='text-9xl uppercase leading-none tracking-tighter font-semibold'>the project?</h1>
                </div>
                <div className="eyes absolute top-1/2 left-1/2" data-scroll data-scroll-section data-scroll-speed="0.4">
                        <div className='absolute flex gap-10 top-1/2 left-1/2 -translate-x-[50%] translate-y-[-50%]'>
              <div className='w-[10vw] h-[10vw] bg-zinc-100 rounded-full flex items-center justify-center'>
                  <div className='w-2/3 h-2/3 bg-zinc-900 rounded-full relative'>
                <div style={{transform:` rotate(${rotate}deg)`}} className="line w-full h-10 absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] ">
                  <div className='w-7 h-7 bg-zinc-100 rounded-full'></div>
                </div>
                
            </div>
        </div>
        <div className='w-[10vw] h-[10vw] bg-zinc-100 rounded-full  flex items-center justify-center'>
          <div className='w-2/3 h-2/3 bg-zinc-900 rounded-full relative'>
             <div style={{transform:` rotate(${rotate}deg)`}} className="line w-full h-10 absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] ">
                  <div className='w-7 h-7 bg-zinc-100 rounded-full'></div>
                </div>
          </div>
        </div>
      </div>





                </div>
         </div ><div data-scroll data-scroll-speed="-.1">
              <Footer />
         </div>
              
    </div>
    
  )
}

export default Eyes2