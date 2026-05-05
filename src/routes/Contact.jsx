import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import ContactForm from '../components/ContactForm'
import img1 from '../assets/img1.webp'
import Footer from '../components/Footer'

function Contact() {
    return (
        <>
            <Navbar />
            <Hero
                cName="hero-mid"
                heroImg={img1}
                title="Contact Us"
                text=""
                btnClass="hide"
            />
            <ContactForm />
            <Footer />
        </>
    )
}

export default Contact