import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import AboutUs from '../components/AboutUs'
import img9 from '../assets/img9.webp'
import Footer from '../components/Footer'

function About() {
  return (
    <>
      <Navbar />
      <Hero
        cName="hero-mid"
        heroImg={img9}
        title="About Us"
        text=""
        btnClass="hide"
      />
      <AboutUs />
      <Footer />
    </>
  )
}

export default About