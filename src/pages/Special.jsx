import React from 'react'
import "./Max.css"

function Special() {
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
      <div className="special-page">
        <div className="special-header">
          <div className="breadcrumb">
            <a href="/">Home</a> <span> - Special Offers</span>
          </div>
          <h1>Special offers</h1>
        </div>

        <div className="special-offer">
          <div className="special-image">
            <img src="https://hotel-uz.com/img/8309761cf6625537.webp" alt="Long stay hotel room" />
          </div>
          <div className="special-content">
            <h2>Long stay</h2>
            <p className="special-intro">An additional 5% discount when booking only on the hotel's website from 7 nights and above.</p>
            <p className="special-description">A convenient rate with the possibility of paying for accommodation upon check-in, booking is possible without advance payment. The price includes the following services:</p>
            <ul>
              <li>Breakfast</li>
              <li>Free Wi-Fi throughout the hotel</li>
              <li>Free access to the gym</li>
              <li>Free parking, subject to availability</li>
            </ul>
            <p className="special-note">The displayed cost in different currencies is indicated approximately. The rate for accommodation is set in US dollars.</p>
            <button className="book-now">BOOK NOW</button>
          </div>
        </div>
      </div>

        <div className="special-offer">
          <div className="special-image">
            <img src="https://hotel-uz.com/img/c8e9c642dda5a4ea.webp" alt="Best price with breakfast" />
          </div>
          <div className="special-content">
            <h2>Best price with breakfast</h2>
            <p className="special-intro">A convenient tariff with the possibility of paying for accommodation upon check-in, booking is possible without advance payment.</p>
            <p className="special-description">The price includes the following services:</p>
            <ul>
              <li>Breakfast</li>
              <li>Free Wi-Fi throughout the hotel</li>
              <li>Free access to the gym</li>
              <li>Free parking, subject to availability</li>
            </ul>
            <p className="special-note">The displayed cost in different currencies is shown approximately. The rate for accommodation is set in US dollars.</p>
            <button className="book-now">BOOK NOW</button>
          </div>
        </div>
         <footer className="footer">
        <div className="footer-content">
          <p>© Hotel Uzbekistan<br/>2026, Official site</p>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="instagram-icon">
            <i className="fab fa-instagram"></i>
          </a>
        </div>
      </footer>

      
    </div>
  )
}

export default Special