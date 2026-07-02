import React from 'react'
import "./Pages.css"

function Rooms() {
  const rooms = [
    {
      id: 1,
      title: "STANDARD SINGLE ROOM",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
      guests: "1 guest",
      area: "18 m²",
      roomCount: "1 room",
      price: "CHECK PRICE",
      bestseller: false
    },
    {
      id: 2,
      title: "STANDARD DOUBLE ROOM WITH 1 BED",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
      guests: "up to 2 guests",
      area: "25 m²",
      roomCount: "1 room",
      price: "CHECK PRICE",
      bestseller: false
    },
    {
      id: 3,
      title: "SUPERIOR DOUBLE ROOM WITH 1 BED",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
      guests: "up to 3 guests",
      area: "35 m²",
      roomCount: "1 room",
      price: "CHECK PRICE",
      bestseller: true
    },
    {
      id: 4,
      title: "STANDARD SINGLE ROOM",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
      guests: "1 guest",
      area: "18 m²",
      roomCount: "1 room",
      price: "CHECK PRICE",
      bestseller: false
    },
    {
      id: 5,
      title: "STANDARD DOUBLE ROOM WITH 1 BED",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
      guests: "up to 2 guests",
      area: "25 m²",
      roomCount: "1 room",
      price: "CHECK PRICE",
      bestseller: false
    }
  ];

  return (
    <div>
      <div className="nav_1">
        <h1>Booking</h1>
        <div className="nav_input">
          <label>Arrival</label>
          <input type="date" />
          <label>Departure</label>
          <input type="date" />
          <label>Guests</label>
          <input type="number" />
        </div>
        <button>Find</button>
      </div>
      
      <div className="rooms-banner">
        <div className="breadcrumb">
          <a href="/">Home</a> <span> - Rooms</span>
        </div>
        <h1>Rooms</h1>
        <p>The Uzbekistan Hotel offers classically furnished rooms and suites with a minibar. The rooms are decorated with dark wooden furniture and elegant fabrics. Each bathroom is equipped with a hairdryer. It offers air-conditioned rooms with a TV.</p>
      </div>

      <div className="rooms-container">
        {rooms.map(room => (
          <div key={room.id} className="room-card">
            {room.bestseller && <div className="bestseller-badge">Bestseller</div>}
            <div className="room-image">
              <img src={room.image} alt={room.title} />
              <div className="room-amenities">
                <span>📡</span>
                <span>🚗</span>
                <span>🛏️</span>
                <span>🏠</span>
                <span>📺</span>
              </div>
            </div>
            <h3>{room.title}</h3>
            <div className="room-details">
              <span>👥 {room.guests}</span>
              <span>📏 {room.area}</span>
              <span>🚪 {room.roomCount}</span>
            </div>
            <button className="check-price-btn">{room.price}</button>
          </div>
        ))}
      </div>
      <footer className="footer">
        <div className="footer-content">
          <p>© Hotel Uzbekistan<br/>2026, Official site</p>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="instagram-icon">📷</a>
        </div>
      </footer>
    </div>
  )
}

export default Rooms