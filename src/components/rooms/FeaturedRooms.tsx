"use client"

import { useRef, useState } from "react"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import FadeInSection from "@/components/animations/FadeInSection"
import AnimatedCard from "@/components/animations/AnimatedCard"
import { Button } from "@/components/ui/button"
import RoomModal from "./RoomModal"

const rooms = [
  {
    name: "Deluxe Room",
    price: "₱3,500",
    description: "Elegant retreat with city views, marble bathroom, and handcrafted furnishings.",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2670&auto=format&fit=crop",
    capacity: "Good for 2",
    beds: "2 single beds / 1 queen sized bed",
  },
  {
    name: "Standard Room",
    price: "₱4,000",
    description: "A cozy and well-appointed room with all the essentials for a comfortable stay.",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=2574&auto=format&fit=crop",
    capacity: "Good for 3",
    beds: "1 queen sized bed and 1 single bed",
  },
  {
    name: "Executive Room",
    price: "₱4,700",
    description: "Sophisticated space with panoramic views, premium amenities, and refined comfort.",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2670&auto=format&fit=crop",
    capacity: "Good for 4",
    beds: "2 queen beds",
  },
  {
    name: "Presidential Room",
    price: "₱5,000",
    description: "The pinnacle of luxury with a private terrace, jacuzzi, and personalized concierge.",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2670&auto=format&fit=crop",
    capacity: "Good for 2",
    beds: "1 king bed",
  },
  {
    name: "Quadruple Room",
    price: "₱8,000",
    description: "Spacious accommodation ideal for groups or families, featuring four comfortable beds.",
    image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2670&auto=format&fit=crop",
    capacity: "Good for 8",
    beds: "4 queen beds",
  },
]

export default function FeaturedRooms() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [selectedRoom, setSelectedRoom] = useState<(typeof rooms)[0] | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const amount = 400
      scrollRef.current.scrollBy({
        left: direction === "left" ? -amount : amount,
        behavior: "smooth",
      })
    }
  }

  const openModal = (room: (typeof rooms)[0]) => {
    setSelectedRoom(room)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setTimeout(() => setSelectedRoom(null), 250)
  }

  const handleBook = () => {
    closeModal()
    setTimeout(() => {
      const el = document.querySelector("#booking")
      if (el) el.scrollIntoView({ behavior: "smooth" })
    }, 300)
  }

  return (
    <section id="rooms" className="relative py-24 md:py-32 bg-cream overflow-hidden">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-dusty-blue/20 rounded-full blur-3xl -z-10" />

      <FadeInSection className="max-w-7xl mx-auto px-6 mb-16">
        <div className="text-center mb-4">
          <span className="font-script-alt text-gold text-lg tracking-widest uppercase">Discover</span>
        </div>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal text-center">
          Featured Rooms
        </h2>
        <div className="w-16 h-px bg-gold/60 mx-auto mt-6" />
        <p className="text-warm-gray font-serif-alt text-lg text-center max-w-2xl mx-auto mt-6">
          Each room at Hotel de Susana is a masterpiece of design and comfort, meticulously crafted to provide an
          unparalleled experience.
        </p>
      </FadeInSection>

      <div className="relative max-w-7xl mx-auto px-6">
        <button
          onClick={() => scroll("left")}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-cream/80 backdrop-blur-sm border border-soft-beige/60 shadow-lg flex items-center justify-center text-charcoal hover:text-gold hover:border-gold/40 transition-all duration-300 hidden md:flex"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => scroll("right")}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-cream/80 backdrop-blur-sm border border-soft-beige/60 shadow-lg flex items-center justify-center text-charcoal hover:text-gold hover:border-gold/40 transition-all duration-300 hidden md:flex"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div
          ref={scrollRef}
          className="flex gap-8 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {rooms.map((room, i) => (
            <AnimatedCard
              key={room.name}
              delay={i * 0.1}
              className="min-w-[340px] md:min-w-[400px] snap-start flex-shrink-0"
            >
              <div
                onClick={() => openModal(room)}
                className="bg-white rounded-2xl overflow-hidden shadow-lg border border-soft-beige/30 group cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    openModal(room)
                  }
                }}
              >
                <div className="relative h-72 overflow-hidden">
                  <motion.img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-4 right-4 bg-cream/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                    <span className="font-serif text-gold font-semibold text-lg">{room.price}</span>
                    <span className="text-warm-gray text-xs ml-1">/ night</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl text-charcoal mb-2">{room.name}</h3>
                  <p className="text-warm-gray font-serif-alt text-base leading-relaxed mb-5">
                    {room.description}
                  </p>
                  <Button
                    variant="outline"
                    className="w-full rounded-full group"
                    onClick={(e) => {
                      e.stopPropagation()
                      openModal(room)
                    }}
                  >
                    <span className="tracking-wider">View Details</span>
                    <span className="ml-2 opacity-0 group-hover:opacity-100 group-hover:ml-3 transition-all duration-300">→</span>
                  </Button>
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>

      <FadeInSection className="max-w-4xl mx-auto px-6 mt-16">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gold/20 shadow-lg p-8 md:p-10 text-center">
          <p className="text-charcoal/90 font-serif-alt text-sm md:text-base leading-loose tracking-wide uppercase">
            The above rates are inclusive of a complimentary
            <br className="hidden sm:block" />
            breakfast good for two
          </p>
          <div className="w-16 h-px bg-gold/40 mx-auto my-5" />
          <p className="text-charcoal/90 font-serif-alt text-sm md:text-base leading-loose tracking-wide uppercase">
            Extra foam will be charged at ₱900 per night
          </p>
          <div className="w-16 h-px bg-gold/40 mx-auto my-5" />
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-8 text-charcoal/90 font-serif-alt text-sm md:text-base leading-loose tracking-wide uppercase">
            <span>Check in time is 2:00 PM</span>
            <span className="hidden sm:inline text-gold">|</span>
            <span>Check out time 12:00 PM</span>
          </div>
        </div>
      </FadeInSection>

      <RoomModal
        room={selectedRoom}
        isOpen={isModalOpen}
        onClose={closeModal}
        onBook={handleBook}
      />
    </section>
  )
}
