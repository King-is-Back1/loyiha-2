import React from 'react'
import"./Navbar.css"
import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <div>
      <div className="nav">
        <img src="https://hotel-uz.com/img/56704777ac967ac1.webp" alt="" />
        <ul>
            <li>
                <NavLink to="/about">About us </NavLink>
            </li>
            <hr />
            <li>
                <NavLink to="/room">Rooms</NavLink>
            </li>
            <hr />
            <li>
                <NavLink to="/spe">Special Offers</NavLink>
            </li>
            <hr />
            <li>
                <NavLink to="/ser">Services</NavLink>
            </li>
            <hr />
            <li>
                <NavLink to="/con">Contacts</NavLink>
            </li>
            <hr />
            <li>
                <NavLink to="/boo">Booking</NavLink>
            </li>
            <hr />
        </ul>
        <br />
        <br />
            <button>My Account</button>
      </div>
   

    </div>
  )
}

export default Navbar