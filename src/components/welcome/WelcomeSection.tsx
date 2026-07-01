"use client"

import FadeInSection from "@/components/animations/FadeInSection"
import TextReveal from "@/components/animations/TextReveal"
import welcomeImage from "@/assets/welcome.png"

export default function WelcomeSection() {
  return (
    <section
      id="welcome"
      className="relative py-24 md:py-32 px-6 overflow-hidden"
    >
      <div className="absolute top-10 left-0 w-64 h-64 opacity-[0.04] pointer-events-none">
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M100 10C120 30 150 40 170 30C180 50 170 80 190 100C170 120 180 150 170 170C150 160 120 170 100 190C80 170 50 160 30 170C20 150 30 120 10 100C30 80 20 50 30 30C50 40 80 30 100 10Z" stroke="#C9A66B" strokeWidth="1.5" fill="none" />
          <path d="M100 40C113 53 133 59 147 53C153 67 147 83 160 100C147 117 153 133 147 147C133 141 113 147 100 160C87 147 67 141 53 147C47 133 53 117 40 100C53 83 47 67 53 53C67 59 87 53 100 40Z" stroke="#C9A66B" strokeWidth="1" fill="none" />
        </svg>
      </div>
      <div className="absolute bottom-20 right-10 w-48 h-48 opacity-[0.03] pointer-events-none">
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="100" r="80" stroke="#C9A66B" strokeWidth="1" fill="none" />
          <circle cx="100" cy="100" r="60" stroke="#C9A66B" strokeWidth="0.5" fill="none" strokeDasharray="4 4" />
          <path d="M100 20L110 45H135L115 60L125 85L100 70L75 85L85 60L65 45H90L100 20Z" stroke="#C9A66B" strokeWidth="0.8" fill="none" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <FadeInSection delay={0.1} className="order-2 md:order-1">
            <div className="relative">
              <div className="relative mb-8">
                <svg
                  viewBox="0 0 400 60"
                  className="w-full max-w-[300px] h-auto mx-auto md:mx-0"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M50 30 Q100 0 150 30 Q200 60 250 30 Q300 0 350 30"
                    stroke="#C9A66B"
                    strokeWidth="1.5"
                    fill="none"
                    opacity="0.6"
                  />
                </svg>
              </div>
              <h2 className="font-script text-6xl md:text-7xl lg:text-8xl text-charcoal mb-6 leading-tight">
                Welcome
              </h2>
              <TextReveal
                text="Nestled in the heart of an untouched paradise, Hotel de Susana is a sanctuary of timeless elegance. Every detail has been curated to offer an experience that transcends the ordinary — where old-world charm meets contemporary luxury.\n\nFrom the moment you arrive, you are enveloped in an atmosphere of refined tranquility. Our dedicated team ensures that your stay is nothing short of extraordinary, crafting memories that will linger long after your departure."
                className="text-warm-gray font-serif-alt text-lg leading-relaxed space-y-4"
              />
              <div className="mt-8 flex items-center gap-4">
                <div className="w-12 h-px bg-gold/60" />
                <span className="font-script-alt text-gold text-lg">Since 1987</span>
              </div>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.3} className="order-1 md:order-2">
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src={welcomeImage}
                  alt="Hotel de Susana signature"
                  className="w-full h-[500px] md:h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 border-2 border-gold/30 rounded-full -z-10" />
              <div className="absolute -top-4 -right-4 w-24 h-24 border border-gold/20 rounded-full -z-10" />
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  )
}
