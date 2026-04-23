import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Education from './components/Education'
import Services from './components/Services'
import MyWebsites from './components/MyWebsites'
import Tetimonails from './components/Tetimonails'
import Contact from './components/Contact'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className='w-full h-full  bg-black '>
      <Header/>
      <Hero/>
      <Education/>
      <Services/>
      <MyWebsites/> 
      <Tetimonails/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App
