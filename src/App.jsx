import React from 'react'
import Navbar from './navbar/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import About from './pages/About'
import Rooms from './pages/Rooms'
import Special from './pages/Special'
import Services from './pages/Services'
import Contacts from './pages/Contacts'
import Booking from './pages/Booking'

function App() {
  return (
    <div>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/about' element={<About/>}/>
      <Route path='/room' element={<Rooms/>}/>
      <Route path='/spe' element={<Special/>}/>
      <Route path='/ser' element={<Services/>}/>
      <Route path='/con' element={<Contacts/>}/>
      <Route path='/boo' element={<Booking/>}/>
    </Routes>
    </BrowserRouter>
    </div>
  )
}

export default App