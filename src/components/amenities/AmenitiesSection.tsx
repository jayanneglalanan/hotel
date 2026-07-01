"use client"

import { Tv, Wine, Waves, Snowflake, Droplets } from "lucide-react"
import FadeInSection from "@/components/animations/FadeInSection"
import poolImage from "@/assets/pool.png"

const amenities = [
  {
    title: "Cable TV",
    description: "Unwind with a wide selection of local and international channels on our high-definition cable television, perfect for relaxing after a day of travel.",
    icon: Tv,
    image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=2670&auto=format&fit=crop",
    reverse: false,
  },
  {
    title: "Mini Bar",
    description: "Enjoy a curated selection of refreshments, snacks, and beverages from your in-room mini bar, stocked for your convenience and comfort.",
    icon: Wine,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2670&auto=format&fit=crop",
    reverse: true,
  },
  {
    title: "Swimming Pool",
    description: "Take a refreshing dip in our sparkling swimming pool, a serene retreat designed for relaxation under the warm sun.",
    icon: Waves,
    image: poolImage,
    reverse: false,
  },
  {
    title: "Air-Conditioned Room",
    description: "Experience cool, restful comfort in every room with individually controlled air conditioning, ensuring the perfect climate for your stay.",
    icon: Snowflake,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2670&auto=format&fit=crop",
    reverse: true,
  },
  {
    title: "Hot and Cold Shower",
    description: "Refresh yourself any time with our hot and cold shower facilities, providing a soothing bath experience tailored to your preference.",
    icon: Droplets,
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=2670&auto=format&fit=crop",
    reverse: false,
  },
]

export default function AmenitiesSection() {
  return (
    <section id="amenities" className="relative py-24 md:py-32 bg-warm-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <FadeInSection>
          <div className="text-center mb-4">
            <span className="font-script-alt text-gold text-lg tracking-widest uppercase">Comfort</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal text-center">
            Hotel Amenities
          </h2>
          <div className="w-16 h-px bg-gold/60 mx-auto mt-6" />
          <p className="text-warm-gray font-serif-alt text-lg text-center max-w-2xl mx-auto mt-6">
            Thoughtful amenities designed to make every stay at Hotel de Susana relaxing and memorable.
          </p>
        </FadeInSection>
      </div>

      <div className="max-w-7xl mx-auto px-6 space-y-24">
        {amenities.map((item, i) => (
          <FadeInSection key={item.title} delay={i * 0.1}>
            <div
              className={`grid md:grid-cols-2 gap-10 md:gap-16 items-center ${
                item.reverse ? "md:grid-flow-dense" : ""
              }`}
            >
              <div className={`relative ${item.reverse ? "md:col-start-2" : ""}`}>
                <div className="relative overflow-hidden rounded-2xl shadow-xl group">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-[350px] md:h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <div className="absolute top-4 left-4 w-16 h-16 bg-cream/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
                    <item.icon className="w-7 h-7 text-gold" />
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-gold/20 rounded-full -z-10" />
                <div className="absolute -top-4 -left-4 w-16 h-16 border border-gold/15 rounded-full -z-10" />
              </div>

              <div className={item.reverse ? "md:col-start-1" : ""}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-px bg-gold/60" />
                  <span className="font-script-alt text-gold text-sm tracking-widest uppercase">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-serif text-3xl md:text-4xl text-charcoal mb-4">{item.title}</h3>
                <p className="text-warm-gray font-serif-alt text-lg leading-relaxed">
                  {item.description}
                </p>
                <div className="mt-6">
                  <svg
                    viewBox="0 0 100 20"
                    className="w-20 h-auto"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5 10 Q25 0 50 10 Q75 20 95 10"
                      stroke="#C9A66B"
                      strokeWidth="1"
                      fill="none"
                      opacity="0.5"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </FadeInSection>
        ))}
      </div>
    </section>
  )
}
