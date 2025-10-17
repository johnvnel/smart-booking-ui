import React from 'react'

export default function Home() {
  return (
    <div className="mock-home">
      <div className="hero-section">
        <div className="hero-content">
          <h2>You're in <span className="accent">Great Hands</span></h2>
        </div>
        <div className="location-info">
          <div className="location-icon-area">
            <div className="location-icon">📍</div>
            <div className="distance">12 km</div>
          </div>
          <div className="location-text">
            <div>Yeshwanthpur Industrial</div>
            <div>Area, Phase 1, Yeshwanthpur,</div>
            <div>Bengaluru, Karnataka</div>
            <div>560022</div>
          </div>
        </div>
      </div>
      
      <div className="homepage-image">
        <img src="/assets/homepage_image.png" alt="Medical care" />
      </div>
      
      <div className="stats-section">
        <div className="stat">
          <div className="stat-number">772k <span className="stat-icon">😊</span></div>
          <div className="stat-description">
            That's the number of patients we've treated and made happy with our services and down-to-earth, humble and friendly staff
          </div>
        </div>
        <div className="stat">
          <div className="stat-number">64% <span className="stat-icon">💬</span></div>
          <div className="stat-description">
            On average, our services cost 1/3 of what you would pay to other hospitals, which means that you get top class services for an affordable rate
          </div>
        </div>
        <div className="stat">
          <div className="stat-number">24/7 <span className="stat-icon">🕐</span></div>
          <div className="stat-description">
            We have 21 locations spread across the city with all hospitals having all services, and doctors who will attend emergency calls within minutes
          </div>
        </div>
      </div>
    </div>
  )
}
