"use client"

import { useState, useMemo } from "react"
import type React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import FadeInSection from "@/components/animations/FadeInSection"
import BookingConfirmationPopup from "./BookingConfirmationPopup"

const ROOM_PRICES: Record<string, number> = {
  "Deluxe Room": 3500,
  "Standard Room": 4000,
  "Executive Room": 4700,
  "Presidential Room": 5000,
  "Quadruple Room": 8000,
}

const ROOM_OPTIONS = [
  "Deluxe Room",
  "Executive Room",
  "Presidential Room",
  "Standard Room",
  "Quadruple Room",
]

const generateBookingRef = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
  let ref = "HDS-"
  for (let i = 0; i < 6; i++) {
    ref += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return ref
}

export default function BookingSection() {
  const [name, setName] = useState("")
  const [address, setAddress] = useState("")
  const [contact, setContact] = useState("")
  const [roomType, setRoomType] = useState(ROOM_OPTIONS[0])
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [pax, setPax] = useState<string>("1")
  const [extraFoam, setExtraFoam] = useState<string>("0")
  const [isPopupOpen, setIsPopupOpen] = useState(false)
  const [bookingRef, setBookingRef] = useState("")

  const pricePerNight = ROOM_PRICES[roomType] ?? 0

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0
    const start = new Date(checkIn)
    const end = new Date(checkOut)
    const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
    return diff > 0 ? diff : 0
  }, [checkIn, checkOut])

  const foamCount = Math.max(0, Number.parseInt(extraFoam || "0", 10))
  const foamChargePerNight = 900
  const extraFoamCharge = useMemo(() => foamCount * foamChargePerNight * nights, [foamCount, nights])

  const roomCost = useMemo(() => pricePerNight * nights, [pricePerNight, nights])

  const totalPrice = useMemo(() => {
    return roomCost + extraFoamCharge
  }, [roomCost, extraFoamCharge])

  const formatPrice = (amount: number) =>
    new Intl.NumberFormat("en-PH", {
      style: "currency",
      currency: "PHP",
      minimumFractionDigits: 0,
    }).format(amount)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setBookingRef(generateBookingRef())
    setIsPopupOpen(true)
  }

  const handleClosePopup = () => {
    setIsPopupOpen(false)
    setBookingRef("")
    setName("")
    setAddress("")
    setContact("")
    setRoomType(ROOM_OPTIONS[0])
    setCheckIn("")
    setCheckOut("")
    setPax("1")
    setExtraFoam("0")
  }

  return (
    <section id="booking" className="relative py-24 md:py-32 bg-cream overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-warm-ivory to-transparent" />
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-dusty-blue/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        <FadeInSection>
          <div className="text-center mb-4">
            <span className="font-script-alt text-gold text-lg tracking-widest uppercase">Reserve</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal text-center">
            Begin Your Journey
          </h2>
          <div className="w-16 h-px bg-gold/60 mx-auto mt-6" />
        </FadeInSection>

        <FadeInSection delay={0.2}>
          <div className="max-w-3xl mx-auto mt-12">
            <div className="bg-white/80 backdrop-blur-md rounded-3xl border border-gold/20 shadow-2xl shadow-gold/5 p-8 md:p-12">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm text-charcoal/70 tracking-wider uppercase font-light">
                    Name
                  </label>
                  <Input
                    type="text"
                    placeholder="Full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-charcoal/70 tracking-wider uppercase font-light">
                    Address
                  </label>
                  <Textarea
                    placeholder="Complete address"
                    className="min-h-[80px]"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-charcoal/70 tracking-wider uppercase font-light">
                    Contact No
                  </label>
                  <Input
                    type="tel"
                    placeholder="Phone number"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    required
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm text-charcoal/70 tracking-wider uppercase font-light">
                      Check-in date
                    </label>
                    <Input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-charcoal/70 tracking-wider uppercase font-light">
                      Check-out date
                    </label>
                    <Input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm text-charcoal/70 tracking-wider uppercase font-light">
                      Room Type
                    </label>
                    <select
                      value={roomType}
                      onChange={(e) => setRoomType(e.target.value)}
                      className="flex h-12 w-full rounded-xl border border-soft-beige/60 bg-cream/80 px-4 py-2 text-sm text-charcoal focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30 transition-all duration-300"
                    >
                      {ROOM_OPTIONS.map((room) => (
                        <option key={room} value={room}>
                          {room}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-charcoal/70 tracking-wider uppercase font-light">
                      No. of pax
                    </label>
                    <Input
                      type="number"
                      min={1}
                      placeholder="Enter number"
                      value={pax}
                      onChange={(e) => setPax(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-charcoal/70 tracking-wider uppercase font-light">
                      Extra Foam
                    </label>
                    <Input
                      type="number"
                      min={0}
                      placeholder="0"
                      value={extraFoam}
                      onChange={(e) => setExtraFoam(e.target.value)}
                    />
                  </div>
                </div>

                <div className="bg-cream/60 rounded-2xl border border-gold/20 p-5 space-y-2">
                  <div className="flex justify-between text-sm text-charcoal/80">
                    <span>Room rate</span>
                    <span className="font-medium">{formatPrice(pricePerNight)} / night</span>
                  </div>
                  <div className="flex justify-between text-sm text-charcoal/80">
                    <span>Nights</span>
                    <span className="font-medium">{nights}</span>
                  </div>
                  <div className="flex justify-between text-sm text-charcoal/80">
                    <span>Room cost</span>
                    <span className="font-medium">{formatPrice(roomCost)}</span>
                  </div>
                  {foamCount > 0 && (
                    <div className="flex justify-between text-sm text-charcoal/80">
                      <span>Extra foam</span>
                      <span className="font-medium">{formatPrice(extraFoamCharge)}</span>
                    </div>
                  )}
                  <div className="w-full h-px bg-gold/20" />
                  <div className="flex justify-between text-base md:text-lg text-charcoal font-serif">
                    <span>Estimated total</span>
                    <span className="text-gold">{formatPrice(totalPrice)}</span>
                  </div>
                </div>

                <div className="pt-4">
                  <Button
                    type="submit"
                    variant="gold"
                    size="xl"
                    className="w-full rounded-full text-sm tracking-[0.25em] py-7"
                  >
                    Reserve Your Stay
                  </Button>
                </div>
              </form>

              <div className="mt-8 pt-6 border-t border-soft-beige/40 text-center">
                <p className="text-warm-gray font-serif-alt text-sm">
                  Or call us at{" "}
                  <a href="tel:+1234567890" className="text-gold hover:underline">
                    +1 (234) 567-890
                  </a>
                </p>
              </div>
            </div>
          </div>
        </FadeInSection>
      </div>

      <BookingConfirmationPopup
        isOpen={isPopupOpen}
        bookingRef={bookingRef}
        roomCost={roomCost}
        extraFoam={foamCount}
        extraFoamCharge={extraFoamCharge}
        totalPrice={totalPrice}
        onClose={handleClosePopup}
      />
    </section>
  )
}
