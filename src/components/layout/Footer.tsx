"use client"

import { useState } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
    </svg>
  )
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  )
}

function PinterestIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2C6.5 2 2 6.5 2 12c0 4.2 2.6 7.8 6.3 9.3-.1-.8-.2-2.1 0-3 .2-.9 1.4-5.8 1.4-5.8s-.4-.8-.4-1.9c0-1.8 1-3.1 2.3-3.1 1.1 0 1.6.8 1.6 1.8 0 1.1-.7 2.7-1.1 4.2-.3 1.3.6 2.3 1.9 2.3 2.3 0 4.1-2.4 4.1-5.9 0-3.1-2.2-5.2-5.4-5.2-3.7 0-5.8 2.7-5.8 5.6 0 1.1.4 2.3 1 2.9.1.1.1.2.1.3l-.4 1.5c-.1.3-.2.4-.5.2-1.8-.8-2.9-3.3-2.9-5.4C4 6.7 7.5 3 12.5 3 16.6 3 20 6.2 20 10.1c0 4-2.6 7.2-6.1 7.2-1.2 0-2.4-.6-2.8-1.3l-.8 3c-.3 1.1-1 2.5-1.6 3.4 1.2.4 2.5.6 3.8.6 5.5 0 10-4.5 10-10S17.5 2 12 2z" />
    </svg>
  )
}

export default function Footer() {
  const [email, setEmail] = useState("")

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault()
    setEmail("")
  }

  return (
    <footer id="footer" className="relative bg-soft-black text-cream/80">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal to-soft-black" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <h3 className="font-script text-3xl text-cream mb-4">Hotel de Susana</h3>
            <p className="font-serif-alt text-cream/60 text-sm leading-relaxed max-w-xs">
              A sanctuary of timeless elegance where every moment is crafted to perfection. Experience luxury reimagined.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <div className="w-8 h-px bg-gold/40" />
              <span className="font-script-alt text-gold text-xs tracking-widest uppercase">Since 1987</span>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg text-cream mb-6">Contact</h4>
            <div className="space-y-3 text-sm text-cream/60 font-serif-alt">
              <p>123 Luxury Avenue, Paradise Bay</p>
              <p>
                <a href="tel:+1234567890" className="hover:text-gold transition-colors">
                  +1 (234) 567-890
                </a>
              </p>
              <p>
                <a href="mailto:reservations@hoteldesusana.com" className="hover:text-gold transition-colors">
                  reservations@hoteldesusana.com
                </a>
              </p>
            </div>

            <div className="flex items-center gap-4 mt-6">
              <a href="#" className="w-9 h-9 rounded-full border border-cream/20 flex items-center justify-center hover:border-gold/60 hover:text-gold transition-all duration-300" aria-label="Instagram">
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-cream/20 flex items-center justify-center hover:border-gold/60 hover:text-gold transition-all duration-300" aria-label="Facebook">
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-cream/20 flex items-center justify-center hover:border-gold/60 hover:text-gold transition-all duration-300" aria-label="Twitter">
                <TwitterIcon className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-cream/20 flex items-center justify-center hover:border-gold/60 hover:text-gold transition-all duration-300" aria-label="Pinterest">
                <PinterestIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg text-cream mb-6">Newsletter</h4>
            <p className="font-serif-alt text-cream/60 text-sm mb-4">
              Subscribe to receive exclusive offers and the latest news.
            </p>
            <form onSubmit={handleNewsletter} className="flex gap-2">
              <div className="relative flex-1">
                <Input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-cream/10 border-cream/20 text-cream placeholder:text-cream/30 rounded-xl h-11"
                />
              </div>
              <Button
                type="submit"
                variant="gold"
                size="icon"
                className="rounded-xl h-11 w-11 flex-shrink-0"
              >
                <ArrowRight className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-cream/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-cream/40 font-serif-alt">
          <p>&copy; {new Date().getFullYear()} Hotel de Susana. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
            <span className="hidden md:inline">|</span>
            <span>Designed with care</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
