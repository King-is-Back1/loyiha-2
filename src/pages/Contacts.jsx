import React from 'react'
import "./Ser.css"

function Contacts() {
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

      <div className="contacts-page">
        <div className="contacts-header">
          <div className="breadcrumb">
            <a href="/">Home</a> <span> - Contacts</span>
          </div>
          <h1>Contacts</h1>
        </div>

        <div className="contacts-content">
          <div className="contacts-left">
            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div className="contact-info">
                <p className="contact-text">100047, Tashkent, 45 Makhtumkuli str.</p>
              </div>
            </div>

            <div className="gps-coordinates">
              <h3>GPS coordinates</h3>
              <p><strong>Latitude:</strong> 41.311341</p>
              <p><strong>Longitude:</strong> 69.282722</p>
            </div>
          </div>

          <div className="contacts-right">
            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <div className="contact-info">
                <p className="contact-text">+99878 1131111</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">✉️</div>
              <div className="contact-info">
                <a href="mailto:reservation@hoteluzbekistan.uz" className="contact-link">reservation@hoteluzbekistan.uz</a>
              </div>
            </div>

            <div className="booking-info">
              <div className="booking-icon">🏨</div>
              <p>Always busy? No time for calls? You wish to book a room in the soonest possible time and make sure the room will be ready for you by the time you arrive? We recommend that you use our online booking with best available prices!</p>
              <button className="book-now-btn">BOOK NOW</button>
            </div>
          </div>
        </div>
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

export default Contacts