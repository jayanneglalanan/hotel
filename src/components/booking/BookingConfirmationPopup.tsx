"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

interface BookingConfirmationPopupProps {
  isOpen: boolean
  bookingRef: string
  roomCost?: number
  extraFoam?: number
  extraFoamCharge?: number
  totalPrice?: number
  onClose: () => void
}

export default function BookingConfirmationPopup({
  isOpen,
  bookingRef,
  roomCost = 0,
  extraFoam = 0,
  extraFoamCharge = 0,
  totalPrice = 0,
  onClose,
}: BookingConfirmationPopupProps) {
  const formatPrice = (amount: number) =>
    new Intl.NumberFormat("en-PH", {
      style: "currency",
      currency: "PHP",
      minimumFractionDigits: 0,
    }).format(amount)

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-charcoal/40 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-cream rounded-3xl border border-gold/30 shadow-2xl shadow-gold/10 p-8 text-center"
          >
            <div className="mx-auto mb-5 w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center">
              <Check className="w-7 h-7 text-gold" strokeWidth={2.5} />
            </div>

            <h3 className="font-serif text-2xl md:text-3xl text-charcoal mb-3">
              Thank You!
            </h3>

            <p className="text-charcoal/80 font-serif-alt mb-5 leading-relaxed">
              Your booking is submitted.
              <br />
              <span className="text-gold font-medium">Ref: {bookingRef}</span>
            </p>

            <div className="bg-white/60 rounded-2xl border border-gold/15 p-4 mb-6 text-left space-y-2">
              <div className="flex justify-between text-sm text-charcoal/80">
                <span>Room cost</span>
                <span className="font-medium">{formatPrice(roomCost)}</span>
              </div>
              {extraFoam > 0 && (
                <div className="flex justify-between text-sm text-charcoal/80">
                  <span>Extra foam</span>
                  <span className="font-medium">{formatPrice(extraFoamCharge)}</span>
                </div>
              )}
              <div className="w-full h-px bg-gold/20" />
              <div className="flex justify-between text-base text-charcoal font-serif">
                <span>Total</span>
                <span className="text-gold">{formatPrice(totalPrice)}</span>
              </div>
            </div>

            <Button
              onClick={onClose}
              variant="gold"
              className="rounded-full px-10 tracking-widest uppercase"
            >
              Close
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
