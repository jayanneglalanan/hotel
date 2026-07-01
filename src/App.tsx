"use client"

import { useEffect, useRef } from "react"
import Lenis from "lenis"
import Navbar from "@/components/layout/Navbar"
import HeroSection from "@/components/hero/HeroSection"
import WelcomeSection from "@/components/welcome/WelcomeSection"
import FeaturedRooms from "@/components/rooms/FeaturedRooms"
import ExperienceSection from "@/components/experience/ExperienceSection"
import AmenitiesSection from "@/components/amenities/AmenitiesSection"
import DiningSection from "@/components/dining/DiningSection"
import BookingSection from "@/components/booking/BookingSection"
import Footer from "@/components/layout/Footer"

function App() {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    })

    lenisRef.current = lenis

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <div className="relative min-h-screen bg-warm-ivory">
      <Navbar />
      <main>
        <HeroSection />
        <WelcomeSection />
        <FeaturedRooms />
        <ExperienceSection />
        <AmenitiesSection />
        <DiningSection />
        <BookingSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
