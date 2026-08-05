import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InfoStrip from './components/InfoStrip';
import Services from './components/Services';
import SymptomChecker from './components/SymptomChecker';
import DoctorSection from './components/DoctorSection';
import ScheduleLocation from './components/ScheduleLocation';
import Reviews from './components/Reviews';
import Faq from './components/Faq';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import BookingModal from './components/BookingModal';
import ReviewModal from './components/ReviewModal';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [isOpenNow, setIsOpenNow] = useState(false);
  const [currentDayIndex, setCurrentDayIndex] = useState(0);

  // Check clinic open/closed status dynamically based on current local time & hours
  useEffect(() => {
    const checkClinicStatus = () => {
      const now = new Date();
      const day = now.getDay(); // 0: Sun, 1: Mon, ... 6: Sat
      setCurrentDayIndex(day);

      const hours = now.getHours();
      const mins = now.getMinutes();
      const currentMin = hours * 60 + mins;

      let open = false;

      if (day >= 1 && day <= 5) {
        // Mon-Fri: 10:30 AM (630 min) to 1:30 PM (810 min) OR 5:00 PM (1020 min) to 7:30 PM (1170 min)
        if ((currentMin >= 630 && currentMin <= 810) || (currentMin >= 1020 && currentMin <= 1170)) {
          open = true;
        }
      } else if (day === 6) {
        // Saturday: 10:00 AM (600 min) to 1:30 PM (810 min)
        if (currentMin >= 600 && currentMin <= 810) {
          open = true;
        }
      } else {
        // Sunday closed
        open = false;
      }

      setIsOpenNow(open);
    };

    checkClinicStatus();
    const interval = setInterval(checkClinicStatus, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  const handleOpenBooking = (serviceName = '') => {
    setSelectedService(serviceName);
    setIsBookingOpen(true);
  };

  return (
    <div className="app-root">
      {/* Navbar */}
      <Navbar
        onBookClick={handleOpenBooking}
        isOpenNow={isOpenNow}
        nextStatusMessage={isOpenNow ? "Clinic is currently open" : "Clinic is currently closed. Next session 10:30 AM / 5:00 PM"}
      />

      <main>
        {/* 1. Home / Hero Section */}
        <Hero
          onBookClick={handleOpenBooking}
          isOpenNow={isOpenNow}
        />

        {/* 2. Meet Our Lead Specialist (Doctor Section right after Home Page) */}
        <DoctorSection onBookClick={handleOpenBooking} />

        {/* Feature Highlights Strip */}
        <InfoStrip />

        {/* 3. Clinical Services Grid (Comprehensive Care) */}
        <Services onSelectService={handleOpenBooking} />

        {/* 4. Interactive Symptom & Gum Health Checker */}
        <SymptomChecker onBookWithService={handleOpenBooking} />

        {/* 5. Verified Patient Feedback (Reviews Section) */}
        <Reviews onAddReviewClick={() => setIsReviewOpen(true)} />

        {/* 6. Visit Our Clinic (Schedule & Location Section right after Verified Patient Feedback) */}
        <ScheduleLocation
          currentDayIndex={currentDayIndex}
          isOpenNow={isOpenNow}
        />

        {/* 7. Frequently Asked Questions */}
        <Faq />
      </main>

      {/* Footer */}
      <Footer onBookClick={handleOpenBooking} />

      {/* Floating Action Buttons */}
      <FloatingActions onBookClick={handleOpenBooking} />

      {/* Booking Wizard Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialService={selectedService}
      />

      {/* Write Review Modal */}
      <ReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        onReviewSubmitted={(newRev) => {
          console.log('New review:', newRev);
        }}
      />
    </div>
  );
}
