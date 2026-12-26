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
import Footer from './components/Footer'
import ClinicGallery from './components/ClinicGallery'
import FAQSection from './components/FAQSection'

function App() {
  
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPayload, setBookingPayload] = useState(null);

  const handleOpenBooking = (payload = null) => {
    setBookingPayload(payload);
    setBookingOpen(true);
  };

  return (
    <>
      
    <BrowserRouter>
    <Navbar onOpenBooking={() => handleOpenBooking(null)} />

    <HeroSection/>
    <ServicesGrid/>
    <DoctorsShowcase/>
    <DiagnosticsSection/>
    <PatientReviews/>
    <LocationAndHours/>
    <ClinicGallery onOpenBooking="{handleOpenBooking}"/>
    <FAQSection onOpenBooking="{handleOpenBooking}"/>
    <BookingDrawer inline initialData={bookingPayload} />
    <BookingDrawer
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialData={bookingPayload}
      />
      <Footer/>
    </BrowserRouter>

    </>
  )
}

export default App
