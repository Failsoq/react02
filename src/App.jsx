import React from 'react'
import Header from './component/Header'
import Footer from './component/Footer'
import Hero from './section/Hero'
import Services from './section/Services'
import Flota from './section/Flota'


const App = () => {
  return (
      <div className="app">
      <Header/>
        <div>
        <section id='hero'>
          <Hero/>
        </section>
        <section id='services'>
          <Services/>
        </section>
        <section id='flota'>
          <Flota/>
        </section>
        </div>
      <Footer/>
      </div>
  )
}

export default App