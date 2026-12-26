import { useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ServicesGrid from './components/ServicesGrid'
import DoctorsShowcase from './components/DoctorsShowcase'
import DiagnosticsSection from './components/DiagnosticsSection'
import PatientReviews from './components/PatientReviews'
import LocationAndHours from './components/LocationAndHours'
import BookingDrawer from './components/BookingDrawer'

function App() {
  
  return (
    <>
      
    <BrowserRouter>
    <Navbar/>

    <HeroSection/>
    <ServicesGrid/>
    <DoctorsShowcase/>
    <DiagnosticsSection/>
    <PatientReviews/>
    <LocationAndHours/>
    <BookingDrawer/>
    </BrowserRouter>

    </>
  )
}

export default App
