import React from 'react'
import Navbar from './components/Navbar'
import TopBar from './components/TopBar'
import Hero from './components/Hero'
import TempleHero from './components/TempleHero'
import Explore from './components/Explore'
import DevoteeCorner from './components/JoinUs'
import DarshanSchedule from './components/DarshanSchedule'
import Donate from './components/Donate'
import Footer from './components/Footer'

function App() {
  return (
    <div className="bg-navy-950 min-h-screen">
      <Navbar />
      <div className="pt-16">
         <TopBar /> 
        <Hero />
        <TempleHero />
        <Explore/>
        < DarshanSchedule />
        <DevoteeCorner/>
        <Donate/>
        <Footer/>
      </div>
    </div>
  )
}

export default App