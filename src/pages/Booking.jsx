import React from 'react'
import "./Book.css"

function Booking() {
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

      <div className="booking-page">
        <div className="booking-header">
          <div className="breadcrumb">
            <a href="/">Home</a> <span> - Booking</span>
          </div>
          <h1>Online booking on the official hotel website</h1>
          <p className="booking-description">
            Hotel Uzbekistan accepts Visa and Mastercard cards and reserves the right to temporarily hold funds on the card prior to your arrival. 
            <strong> The displayed cost in different currencies is indicated approximately. The rate for accommodation is set in US dollars.</strong>
          </p>
        </div>

        <div className="booking-container">
          <div className="currency-selector">
            <span className="flag">🇬🇧</span>
            <strong>USD</strong>
          </div>

          <div className="booking-form">
            <h2>Details of your stay</h2>

            <div className="form-row">
              <div className="form-field">
                <label>Check-in date</label>
                <input type="text" value="17 May 2026" readOnly />
              </div>
              <div className="form-field">
                <label>Check-out date</label>
                <input type="text" value="18 May 2026" readOnly />
              </div>
            </div>

            <div className="form-section">
              <div className="section-label">Stay in room</div>
              <div className="section-note">Guests aged 12 or above</div>
              
              <div className="form-row-guests">
                <div className="select-field">
                  <span className="select-icon">👤</span>
                  <select>
                    <option>2 adults</option>
                    <option>1 adult</option>
                    <option>3 adults</option>
                  </select>
                </div>
                <div className="select-field">
                  <span className="select-icon">＋</span>
                  <select>
                    <option>Add a child</option>
                    <option>1 child</option>
                    <option>2 children</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="extra-room">
              <button type="button">Extra room +</button>
            </div>

            <div className="form-divider"></div>

            <div className="promo-code">
              <input type="checkbox" id="promo" />
              <label htmlFor="promo">I have a promo code</label>
            </div>

            <button className="btn-check-availability">CHECK AVAILABILITY</button>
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

export default Booking