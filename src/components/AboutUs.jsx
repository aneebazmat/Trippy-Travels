import React from 'react'
import './AboutUsStyles.css'

const StatCard = ({ value, label }) => (
  <div className="stat-card">
    <h3>{value}</h3>
    <p>{label}</p>
  </div>
)

const TeamCard = ({ name, role, bio }) => (
  <div className="team-card">
    <h4>{name}</h4>
    <span>{role}</span>
    <p>{bio}</p>
  </div>
)

const ValueCard = ({ title, description }) => (
  <div className="value-card">
    <h4>{title}</h4>
    <p>{description}</p>
  </div>
)

function AboutUs() {
  return (
    <div className="about-page">
      <section className="about-intro">
        <div className="about-copy">
          <span>Who we are</span>
          <h2>We help travelers explore the world with confidence</h2>
          <p>
            At Trippy, we combine local expertise, personalized travel planning,
            and unforgettable experiences to make every trip effortless and
            inspiring. Our team crafts journeys that reflect your interests,
            whether you crave cultural immersion, scenic adventure, or total
            relaxation.
          </p>
        </div>
        <div className="about-highlights">
          <div>
            <h3>Our mission</h3>
            <p>
              Turn every destination into a meaningful memory by giving guests
              thoughtful service, seamless planning, and honest guidance.
            </p>
          </div>
          <div>
            <h3>Our promise</h3>
            <p>
              We keep travel simple, safe, and flexible with real support at
              every step of your journey.
            </p>
          </div>
        </div>
      </section>

      <section className="about-stats">
        <StatCard value="120+" label="Trips curated" />
        <StatCard value="50+" label="Destinations served" />
        <StatCard value="98%" label="Traveler satisfaction" />
      </section>

      <section className="about-team">
        <div className="section-header">
          <span>Meet the team</span>
          <h2>People behind our travel stories</h2>
        </div>
        <div className="team-grid">
          <TeamCard
            name="Hafiz Aneeb Azmat"
            role="Founder & Lead Planner"
            bio="Ava designs immersive itineraries that blend culture, nature, and comfort."
          />
          <TeamCard
            name="Saad Ali"
            role="Experience Designer"
            bio="Noah creates local adventures that feel authentic, effortless, and fun."
          />
          <TeamCard
            name="Mubeen Ahmad"
            role="Guest Support"
            bio="Mia makes sure every traveler receives fast, friendly assistance."
          />
        </div>
      </section>

      <section className="about-values">
        <div className="section-header">
          <span>Our values</span>
          <h2>What drives every journey</h2>
        </div>
        <div className="value-grid">
          <ValueCard
            title="Authenticity"
            description="We choose experiences that reflect the true spirit of each place."
          />
          <ValueCard
            title="Care"
            description="Every itinerary is built with your comfort, safety, and delight in mind."
          />
          <ValueCard
            title="Simplicity"
            description="We handle the details so you can focus on enjoying your adventure."
          />
        </div>
      </section>
    </div>
  )
}

export default AboutUs
