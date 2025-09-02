import React from 'react'

function Cards() {
  return (
    <div className='w-full h-screen flex gap-5 items-center px-20 relative' data-scroll data-scroll-section data-scroll-speed="-0.2">
        <div className="cardcontainer w-1/2 h-[50vh]">
            <div className="card w-full h-full bg-[#004d43] rounded-xl flex items-center justify-center relative">
                    <img className='w-32' src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" />
                    <button className='absolute left-10 bottom-10 border-2 rounded-full px-5 py-1 text-[#CDEA68]'>&copy;2019-2025</button>
                </div>        
        </div>
        <div className="cardcontainer flex gap-5 w-1/2 h-[50vh]">
            <div className="card w-1/2 h-full bg-[#212121]  rounded-xl flex items-center justify-center relative">
                <img src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg" alt="" />
                 <button className='absolute left-8 bottom-10 border-2 rounded-full px-5 py-1 text-[#fff] tracking-tighter'>RATING 5.0 ON CLUTCH</button>

            </div>
            <div className="card w-1/2 h-full bg-[#212121]  rounded-xl flex items-center justify-center relative">
                <img className='w-32' src="https://ochi.design/wp-content/uploads/2022/04/logo003.png" alt="" />
                 <button className='absolute left-5 bottom-10 border-2 rounded-full px-5 py-1 text-[#fff] tracking-tighter leading-none'>BUSINESS BOOTCAMP ALUMINI</button>
            
            </div>        
        </div>
    </div>
  )
}

export default Cards