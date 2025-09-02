
import './App.css'
import Navbar from './Components/Navbar'
import LandingPage from './Components/LandingPage'
import Marquee from './Components/Marquee'
import About from './Components/About'
import Eyes from './Components/Eyes'
import Featured from './Components/Featured'
import Cards from './Components/Cards'
import Footer from './Components/Footer'
import LocomotiveScroll from 'locomotive-scroll';
import Eyes2 from './Components/Eyes2'
import Video from './Components/Video'

function App() {

    const locomotiveScroll = new LocomotiveScroll();

  return (
    <div className='w-full min-h-screen bg-[#F1F1F1] text-black'>
      <Navbar/>
      <LandingPage />
       <Marquee/>
       <About/>
       <Eyes />
       <Featured/>
       <Cards />
       <Eyes2 />
       
    </div>
  )
}

export default App
