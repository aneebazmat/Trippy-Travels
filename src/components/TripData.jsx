import './TripStyles.css'

function TripData(props){
    return(
        <div className='t-data'>
            <div className='t-image'>
                <img src={props.image} alt="image" loading="lazy" />
            </div>
            <h4>{props.heading}</h4>
            <p> {props.text} </p>
        </div>
    )
}

export default TripData;