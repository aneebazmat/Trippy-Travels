import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Services from '../components/Services'
import img4 from '../assets/img4.webp'
import Trip from '../components/Trip'
import Footer from '../components/Footer'

function ServicesPage() {
  return (
    <>
      <Navbar />
      <Hero
        cName="hero-mid"
        heroImg={img4}
        title="Our Services"
        text=""
        btnClass="hide"
      />
      <Services />
      <Trip />
      <Footer />
    </>
  )
}

export default ServicesPage