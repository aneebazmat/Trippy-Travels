import React from 'react'
import img2 from '../assets/img2_sm.webp'
import img5 from '../assets/img5_sm.webp'
import img6 from '../assets/img6_sm.webp'
import img7 from '../assets/img7_sm.webp'
import img8 from '../assets/img8_sm.webp'
import img9 from '../assets/img9_sm.webp'
import img10 from '../assets/img10_sm.webp'
import img11 from '../assets/img11_sm.webp'
import './DestinationStyles.css'

function Destination() {
    return (
        <div className='destination'>
            <h1>Popular Destinations</h1>
            <p>Tours give you the opportunity to see a lot, within a time frame.</p>

            {/* first destination card */}
            <div className='destination-card'>
                <div className='text'>
                    <h2>Taal Volcano, Batangas</h2>
                    <p>
                        Discover the mesmerizing beauty of Taal Volcano, one of the Philippines' most iconic natural wonders. Located in Batangas province, this active stratovolcano is surrounded by the magnificent Taal Lake, creating a breathtaking landscape that attracts nature enthusiasts from around the world. Hike to the summit and be rewarded with panoramic views of the crater, lush green forests, and the serene waters below. The unique ecosystem here is home to diverse flora and fauna, making it a paradise for wildlife photographers and nature lovers. Whether you're seeking adventure, tranquility, or geological marvels, Taal Volcano offers an unforgettable experience that connects you with nature's raw power and beauty.
                    </p>
                </div>

                <div className='images'>
                    <img src={img2} alt="Taal Volcano 1" loading="lazy" />
                    <img src={img5} alt="Taal Volcano 2" loading="lazy" />
                </div>
            </div>

            {/* second destination card (reverse layout) */}
            <div className='destination-card reverse'>
                <div className='text'>
                    <h2>Chocolate Hills, Bohol</h2>
                    <p>
                        Experience the enchanting spectacle of Chocolate Hills, a geological marvel that covers approximately 50 square kilometers and features thousands of cone-shaped limestone hills scattered across the landscape of Bohol province. Named for their distinctive brown appearance during the dry season when the grass dies and resembles chocolate, these hills transform into lush green formations during the rainy months. This UNESCO World Heritage Site is a testament to nature's incredible artistry and has become one of the Philippines' most visited natural attractions. Visitors can climb to the viewpoint on Chocolate Hills and take in the seemingly endless panorama of these mysterious formations. The area also offers thrilling activities such as zip-lining, ATV rides, and cultural experiences with the local Ati people, making it an ideal destination for adventure seekers and cultural explorers alike.
                    </p>
                </div>

                <div className='images'>
                    <img src={img6} alt="Chocolate Hills 1" loading="lazy" />
                    <img src={img7} alt="Chocolate Hills 2" loading="lazy" />
                </div>
            </div>

            {/* third destination card */}
            <div className='destination-card'>
                <div className='text'>
                    <h2>Palawan's Underground River, Palawan</h2>
                    <p>
                        Journey through one of the world's most magnificent natural wonders – the Puerto Princesa Subterranean River in Palawan. This UNESCO World Heritage Site features an underground river that flows through spectacular limestone caves, creating an otherworldly landscape filled with stalactites, stalagmites, and underground waterfalls. The 8.2-kilometer navigable portion takes visitors on an unforgettable boat expedition through pristine caverns where the sounds of nature echo and the air is thick with mystique. The surrounding area is rich with biodiversity, featuring unique flora, fauna, and geological formations found nowhere else on Earth. This eco-tourism destination offers a perfect blend of adventure, natural beauty, and environmental conservation, making it essential for anyone seeking to explore the hidden treasures of the Philippines.
                    </p>
                </div>

                <div className='images'>
                    <img src={img8} alt="Underground River 1" loading="lazy" />
                    <img src={img9} alt="Underground River 2" loading="lazy" />
                </div>
            </div>

            {/* fourth destination card (reverse layout) */}
            <div className='destination-card reverse'>
                <div className='text'>
                    <h2>Boracay Island, Aklan</h2>
                    <p>
                        Welcome to Boracay, the crown jewel of Philippine beach destinations and one of the world's most beautiful islands. Boasting pristine white-sand beaches stretching for kilometers, crystal-clear turquoise waters, and breathtaking sunsets that paint the sky in magnificent hues, Boracay offers the ultimate tropical paradise experience. The island is a haven for water sports enthusiasts, offering world-class opportunities for windsurfing, parasailing, jet skiing, and scuba diving to explore vibrant coral reefs teeming with marine life. Beyond the beach, Boracay features a vibrant nightlife scene, world-class resorts, restaurants serving international and local cuisines, and charming local markets filled with unique souvenirs and handicrafts. Whether you're seeking relaxation on pristine shores, adventurous water activities, or cultural experiences, Boracay offers something for every traveler.
                    </p>
                </div>

                <div className='images'>
                    <img src={img10} alt="Boracay 1" loading="lazy" />
                    <img src={img11} alt="Boracay 2" loading="lazy" />
                </div>
            </div>
        </div>
    )
}

export default Destination