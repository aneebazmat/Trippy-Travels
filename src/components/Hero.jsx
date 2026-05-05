import React from 'react'
import './HeroStyles.css'

function Hero(props) {
    return (

        <>

            <div className={props.cName}>
                <img src={props.heroImg} alt="HeroImg" loading="eager" fetchpriority="high" />
            </div>

              <div className='hero-text'>
                <h1>{props.title}</h1>
                <p>{props.text}</p>
                <a href={props.url} className={props.btnClass}>{props.btnText}</a>
            </div>

        </>




    )
}

export default Hero