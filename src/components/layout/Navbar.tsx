"use client"

import { useState, useEffect } from "react"
import { motion, useScroll, useMotionValueEvent } from "framer-motion"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { label: "Welcome", href: "#welcome" },
  { label: "Rooms", href: "#rooms" },
  { label: "Amenities", href: "#amenities" },
  { label: "Dining", href: "#dining" },
  { label: "Contact", href: "#footer" },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 100)
  })

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileOpen])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
    }
  }

  const textColor = scrolled ? "text-charcoal" : "text-cream"
  const linkColor = scrolled ? "text-charcoal/70" : "text-cream/80"
  const headerBg = scrolled ? "bg-warm-ivory/95 backdrop-blur-xl border-b border-soft-beige/50" : "bg-transparent border-b border-transparent"

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${headerBg}`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, "#hero")}
          className={`font-script text-2xl md:text-3xl transition-colors duration-500 ${scrolled ? "text-charcoal" : "text-cream"} hover:text-gold`}
        >
          Hotel de Susana
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`text-sm tracking-widest uppercase font-light transition-all duration-300 hover:text-gold ${linkColor}`}
            >
              {link.label}
            </a>
          ))}
          <Button
            variant="gold"
            size="sm"
            className="rounded-full tracking-wider"
            onClick={() => {
              const el = document.querySelector("#booking")
              if (el) el.scrollIntoView({ behavior: "smooth" })
            }}
          >
            Book Your Stay
          </Button>
        </div>

        <button
          className="lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className={`w-6 h-6 ${textColor}`} />
          ) : (
            <Menu className={`w-6 h-6 ${textColor}`} />
          )}
        </button>
      </nav>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="lg:hidden bg-cream/95 backdrop-blur-xl border-b border-soft-beige/50"
        >
          <div className="px-6 py-8 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm tracking-widest uppercase text-charcoal/70 hover:text-gold transition-colors py-2"
              >
                {link.label}
              </a>
            ))}
            <Button
              variant="gold"
              className="rounded-full mt-4"
              onClick={() => {
                setMobileOpen(false)
                const el = document.querySelector("#booking")
                if (el) el.scrollIntoView({ behavior: "smooth" })
              }}
            >
              Book Your Stay
            </Button>
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}
