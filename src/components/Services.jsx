import React from 'react'
import './ServicesStyles.css'

const ServiceCard = ({ icon, title, description }) => (
  <div className="service-card">
    <div className="service-icon">
      <i className={icon}></i>
    </div>
    <h3>{title}</h3>
    <p>{description}</p>
  </div>
)

function Services() {
  return (
    <div className="services">
      <div className="services-container">
        <div className="services-header">
          <span>What We Offer</span>
          <h2>Our Travel Services</h2>
          <p>
            Discover our comprehensive range of travel services designed to make your journey
            unforgettable. From personalized itineraries to seamless bookings, we've got you covered.
          </p>
        </div>

        <div className="services-grid">
          <ServiceCard
            icon="fas fa-map-marked-alt"
            title="Guided Tours"
            description="Expert local guides lead you through hidden gems and cultural hotspots, sharing fascinating stories and insights."
          />

          <ServiceCard
            icon="fas fa-hotel"
            title="Accommodation Booking"
            description="Find the perfect place to stay, from luxury resorts to cozy boutique hotels, tailored to your preferences and budget."
          />

          <ServiceCard
            icon="fas fa-plane"
            title="Flight & Transportation"
            description="Seamless booking for flights, trains, buses, and private transfers to get you where you need to be comfortably."
          />

          <ServiceCard
            icon="fas fa-utensils"
            title="Dining Experiences"
            description="Curated restaurant recommendations and reservations for authentic local cuisine and fine dining experiences."
          />

          <ServiceCard
            icon="fas fa-camera"
            title="Photography Tours"
            description="Capture stunning moments with professional photography guidance and access to the best scenic locations."
          />

          <ServiceCard
            icon="fas fa-shield-alt"
            title="Travel Insurance"
            description="Comprehensive coverage for peace of mind, including trip cancellations, medical emergencies, and lost baggage."
          />

          <ServiceCard
            icon="fas fa-users"
            title="Group Travel"
            description="Organized group tours and custom packages for families, friends, or corporate teams with special group rates."
          />

          <ServiceCard
            icon="fas fa-headset"
            title="24/7 Support"
            description="Round-the-clock assistance from our travel experts, available whenever you need help during your journey."
          />
        </div>
      </div>
    </div>
  )
}

export default Services