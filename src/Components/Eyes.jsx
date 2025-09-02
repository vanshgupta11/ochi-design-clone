import React, { useEffect, useState } from 'react'
import Video from './Video';

function Eyes() {
  const [rotate,setRotate] = useState(0);
  const [play, setPlay] = useState(false);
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
   
  function playing(){
    setPlay((prev)=>!prev)
  }

  return (
      

    <div>{!play?(<div className='eyes w-full h-screen overflow-hidden' >
        <div data-scroll data-scroll-speed="-0.7" onClick={playing} className=' relative  w-full h-full bg-cover bg-center bg-[url("https://ochi.design/wp-content/uploads/2022/05/Top-Viewbbcbv-1-scaled.jpg")]'>

      <div className='absolute flex gap-10 top-1/2 left-1/2 -translate-x-[50%] translate-y-[-50%]'>
        <div className='w-[13vw] h-[13vw] bg-zinc-100 rounded-full flex items-center justify-center'>
            <div className='w-2/3 h-2/3 bg-zinc-900 rounded-full relative flex items-center justify-center' >
                  <h3 className='text-white font-light'>PLAY</h3>
                <div style={{transform:` rotate(${rotate}deg)`}} className="line w-full h-10 absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] ">
                  <div className='w-7 h-7 bg-zinc-100 rounded-full'></div>
                </div>
                
            </div>
        </div>
        <div className='w-[13vw] h-[13vw] bg-zinc-100 rounded-full  flex items-center justify-center'>
          <div className='w-2/3 h-2/3 bg-zinc-900 rounded-full relative  flex items-center justify-center'>
            <h3 className='text-white font-light'>PLAY</h3>
             <div style={{transform:` rotate(${rotate}deg)`}} className="line w-full h-10 absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] ">
                  <div className='w-7 h-7 bg-zinc-100 rounded-full'></div>
                </div>
          </div>
        </div>
      </div>

        </div>
    </div>):(<div onClick={playing} ><Video /></div>)}</div>
    
  )
}

export default Eyes