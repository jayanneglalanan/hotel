"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, Users, BedDouble } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Room {
  name: string
  price: string
  description: string
  image: string
  capacity: string
  beds: string
}

interface RoomModalProps {
  room: Room | null
  isOpen: boolean
  onClose: () => void
  onBook?: () => void
}

export default function RoomModal({ room, isOpen, onClose, onBook }: RoomModalProps) {
  if (!room) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-charcoal/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl bg-cream rounded-3xl border border-gold/30 shadow-2xl shadow-gold/10 overflow-hidden"
          >
            <button
              onClick={onClose}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-cream/90 backdrop-blur-sm border border-soft-beige/60 flex items-center justify-center text-charcoal hover:text-gold transition-colors"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative h-44 md:h-52 overflow-hidden">
              <img
                src={room.image}
                alt={room.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-3 left-5 right-5">
                <h3 className="font-serif text-2xl md:text-3xl text-cream mb-0.5">
                  {room.name}
                </h3>
                <p className="text-cream/90 font-serif-alt text-base">
                  {room.price} <span className="text-sm">/ night</span>
                </p>
              </div>
            </div>

            <div className="p-5 md:p-6 space-y-4">
              <p className="text-warm-gray font-serif-alt text-base leading-relaxed">
                {room.description}
              </p>

              <div className="grid sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-3 bg-white/60 rounded-xl border border-gold/15 p-3">
                  <div className="w-9 h-9 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <Users className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <p className="text-[10px] text-charcoal/60 tracking-widest uppercase font-light">
                      Capacity
                    </p>
                    <p className="text-charcoal text-sm font-medium">{room.capacity}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-white/60 rounded-xl border border-gold/15 p-3">
                  <div className="w-9 h-9 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <BedDouble className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <p className="text-[10px] text-charcoal/60 tracking-widest uppercase font-light">
                      Beds
                    </p>
                    <p className="text-charcoal text-sm font-medium">{room.beds}</p>
                  </div>
                </div>
              </div>

              <Button
                onClick={onBook}
                variant="gold"
                size="lg"
                className="w-full rounded-full tracking-widest uppercase"
              >
                Book This Room
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
