import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import img3 from '../assets/img3.webp'
import Destination from '../components/Destination'
import Trip from '../components/Trip'
import Footer from '../components/Footer'

function Home() {
    return (
        <>
            <Navbar />
            <Hero

                cName="hero"
                heroImg={img3}
                title="Your Journey Your Story !!"
                text="Choose Your Favorite Destination"
                url="/"
                btnClass="show"
                btnText="Travel Plan"

            />

            <Destination/>
            <Trip/>
            <Footer/>

        </>
    )
}

export default Home