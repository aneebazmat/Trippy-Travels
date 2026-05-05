import './TripStyles.css'
import TripData from './TripData';
import img12 from '../assets/img12_sm.webp'
import img13 from '../assets/img13_sm.webp'
import img14 from '../assets/img14_sm.webp'

function Trip(){
    return(
        <div className='trip'>
            <h1>Recent Trips</h1>
            <p>You can discover unique destinations using Google Map</p>

            <div className='tripCard'>
                <TripData
                    image={img12}
                    heading="Trip in Malaysia"
                    text="Malaysia offers a diverse range of experiences from bustling cities like Kuala Lumpur to serene beaches in Langkawi. Explore the Petronas Towers, enjoy street food, and immerse yourself in the rich cultural heritage of this Southeast Asian gem."
                />
                <TripData
                    image={img13}
                    heading="Trip in France"
                    text="France is a country of romance and culture. Visit the Eiffel Tower in Paris, stroll through the vineyards of Bordeaux, and experience the art and cuisine that make France a timeless destination for travelers worldwide."
                />
                <TripData
                    image={img14}
                    heading="Trip in Australia"
                    text="Australia boasts stunning natural wonders from the Great Barrier Reef to the Outback. Discover Sydney's iconic Opera House, surf in Bondi Beach, and encounter unique wildlife in this vast and diverse continent."
                />
            </div>
        </div>
    )
}

export default Trip;