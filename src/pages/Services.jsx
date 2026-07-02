import React from 'react'
import "./Ser.css"

function Services() {
  return (
    <div>
      <div className="nav_1">
        <div className="nav_booking">
          <h1>BOOKING</h1>
          <p>Best price guarantee</p>
        </div>
        <div className="nav_input">
          <div className="input-group">
            <label>Arrival</label>
            <input type="date" defaultValue="2026-05-17" />
          </div>
          <div className="input-group">
            <label>Departure</label>
            <input type="date" defaultValue="2026-05-18" />
          </div>
          <div className="input-group">
            <label>Guests</label>
            <input type="number" defaultValue="2" />
          </div>
        </div>
        <button>FIND</button>
      </div>

      <div className="services-page">
        <div className="services-header">
          <div className="breadcrumb">
            <a href="/">Home</a> <span> - Services</span>
          </div>
          <h1>Services</h1>
          <p className="services-intro">We always welcome our guests and ready to make your stay pleasant and comfortable in Uzbekistan hotel</p>
        </div>

        <div className="services-section">
          <h2>Services with room stay</h2>

          <div className="service-item">
            <div className="service-image">
              <img src="https://hotel-uz.com/img/38f4f294ee18b527.webp" alt="Buffet breakfast" />
            </div>
            <div className="service-content">
              <h3>Buffet breakfast</h3>
              <p>A buffet breakfast is included in the room rate. Breakfast is served daily from 07:00 to 10:00 a.m. We are pleased to offer our guests dishes of Uzbek, Russian, European, Asian, and American cuisine.</p>
            </div>
          </div>

          <div className="service-item">
            <div className="service-image">
              <img src="https://hotel-uz.com/img/6bad55a2b46d43a0.webp" alt="Free private parking" />
            </div>
            <div className="service-content">
              <h3>Free private parking</h3>
              <p>Free parking is available at the hotel</p>
            </div>
          </div>
        </div>
      </div>

      <div className="amenities-section">
        <h2>Amenities</h2>
        <div className="amenities-grid">
          <div className="amenity-item">
            <div className="amenity-icon">📺</div>
            <p>TV set</p>
          </div>
          <div className="amenity-item">
            <div className="amenity-icon">✓</div>
            <p>flat-screen TV</p>
          </div>
          <div className="amenity-item">
            <div className="amenity-icon">📺</div>
            <p>cable television</p>
          </div>
          <div className="amenity-item">
            <div className="amenity-icon">💡</div>
            <p>lamp</p>
          </div>
          <div className="amenity-item">
            <div className="amenity-icon">✓</div>
            <p>fan coil cooling system</p>
          </div>
          <div className="amenity-item">
            <div className="amenity-icon">🔒</div>
            <p>electronic lock</p>
          </div>
        </div>
        <a href="#" className="show-all-link">Show all</a>
      </div>
      <footer className="footer">
        <div className="footer-content">
          <p>© Hotel Uzbekistan<br />2026, Official site</p>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="instagram-icon">
            <i className="fab fa-instagram"></i>
          </a>
        </div>
      </footer>

    </div>
  )
}

export default Services