"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"
import TypewriterHeading from "@/components/animations/TypewriterHeading"
import { Button } from "@/components/ui/button"
import hotelImage from "@/assets/hotel.png"

export default function HeroSection() {
  const [showSubtitle, setShowSubtitle] = useState(false)
  const [headingComplete, setHeadingComplete] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (headingComplete) {
      const timer = setTimeout(() => setShowSubtitle(true), 300)
      return () => clearTimeout(timer)
    }
  }, [headingComplete])

  const scrollDown = () => {
    const welcome = document.querySelector("#welcome")
    if (welcome) {
      welcome.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden"
    >
      <div className="absolute inset-0">
        <img
          src={hotelImage}
          alt="Hotel de Susana exterior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
      </div>

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-4"
        >
          <span className="font-script-alt text-gold text-lg md:text-xl tracking-widest uppercase block mb-2 opacity-80">
            Welcome to
          </span>
        </motion.div>

        <TypewriterHeading
          text="HOTEL DE SUSANA"
          speed={80}
          delay={800}
          onComplete={() => setHeadingComplete(true)}
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-cream tracking-widest"
        />

        {showSubtitle && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
            className="mt-6"
          >
            <p className="font-serif-alt text-cream/90 text-lg md:text-xl lg:text-2xl italic font-light tracking-wide">
              Experience timeless elegance and comfort.
            </p>
          </motion.div>
        )}

        {showSubtitle && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="mt-10"
          >
            <Button
              variant="gold"
              size="xl"
              className="rounded-full px-10 py-6 text-sm tracking-[0.25em]"
              onClick={() => {
                const el = document.querySelector("#booking")
                if (el) el.scrollIntoView({ behavior: "smooth" })
              }}
            >
              Book Your Stay
            </Button>
          </motion.div>
        )}
      </div>

      <motion.button
        onClick={scrollDown}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-cream/70 hover:text-gold transition-colors duration-300"
        initial={{ opacity: 0 }}
        animate={
          showSubtitle
            ? { opacity: 1, y: [0, 8, 0] }
            : { opacity: 0 }
        }
        transition={{
          opacity: { duration: 0.8, delay: 1.5 },
          y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
        }}
        aria-label="Scroll down"
      >
        <ChevronDown className="w-8 h-8" />
      </motion.button>
    </section>
  )
}
