import React from 'react'
import "./Pages.css"

function About() {
  return (
    <div>
      <div className="nav_1">
        <h1>Booking</h1>
        <div className="nav_input">
          <label>Arrival</label>
          <input type="data" />
          <label >Departure</label>
          <input type="data" />
          <label >Guests</label>
          <input type="data" />
        </div>
        <button>Find</button>
      </div>
      <br />
      <div className="banner">
        <img src="https://hotel-uz.com/img/af1fcfe4180beeb8.webp" alt="" />
        <p>
          We are glad to welcome you to the Uzbekistan Hotel, which has been famous for its oriental hospitality since 1974 and is located in the very center of Tashkent!
          We offer cozy rooms of different categories with air conditioning and a TV. The Uzbekistan Hotel offers classically furnished rooms and suites. The rooms are decorated with dark wooden furniture and elegant fabrics.
          European and local cuisine is served in our restaurants on the 1st and 17th floor. Our Cafe-Bar offers a wide selection of hot and cold drinks.
          There are many attractions, shops and cafes very close to the hotel. Amir Temur metro station is a 5-minute walk away.
          Staff at the 24-hour front desk can arrange a shuttle service to Tashkent Airport, which is 10 km away.
          Welcome to the Uzbekistan Hotel!</p>
      </div>
      <div className="terms-section">
        <h2>Terms of stay</h2>
        <p className="terms-intro">The hotel rules are general and may vary depending on the type of accommodation you choose. Children of any age are allowed. Children aged 7 years and older are considered adults.</p>
        <div className="terms-table">
          <div className="term-item">
            <div className="term-label">Check-in</div>
            <div className="term-value">14:00</div>                                 
          </div>              
          <div className="term-item">
            <div className="term-label">Check-out</div>
            <div className="term-value">12:00</div>
          </div>
          <div className="term-item">
            <div className="term-label">Booking cancellation</div>
            <div className="term-value">Cancellation and prepayment policies depend on the chosen tariff plan. Please enter the dates of your stay and check the conditions of booking. Basic plan: You are free to cancel booking up to 24 hours prior to arrival. Non-refundable tariff plan: You make a Deposit of the full stay on the day of booking. In case of cancellation the Deposit is not refundable.</div>
          </div>
        </div>
      </div>
      <div className="cancellation-section">
        <h2>Cancellation policy</h2>
        <p>Cancellation and prepayment policies depend on the chosen tariff plan. Please enter the dates of your stay and check the conditions of booking. Basic plan: You are free to cancel booking up to 24 hours prior to arrival. Non-refundable tariff plan: You make a Deposit of the full stay on the day of booking. In case of cancellation the Deposit is not refundable.</p>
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

export default About