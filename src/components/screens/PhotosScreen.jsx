"use client"

import { motion } from "framer-motion"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, EffectCards } from "swiper/modules" 
import "swiper/css"
import "swiper/css/effect-cards"
import { Mail, Heart } from "lucide-react" 
import Button from "../Button"

const photos = [
  "/images/1.jpeg",
  "/images/2.jpeg",
  "/images/3.jpeg",
  "/images/4.jpeg",
]

// Pure SVG Bunting - Never breaks!
const Bunting = () => (
  <svg viewBox="0 0 1000 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-5xl h-24 md:h-32 drop-shadow-sm">
    <path d="M-50 20 Q 250 80 500 20 Q 750 80 1050 20" stroke="#ffb3c6" strokeWidth="2" fill="none" />
    <polygon points="50,38 70,70 90,43" fill="#ffb3c6" />
    <polygon points="150,55 170,85 190,58" fill="#d4bbfc" />
    <polygon points="250,68 270,95 290,68" fill="#fecfef" />
    <polygon points="350,65 370,90 390,62" fill="#fca5a5" />
    <polygon points="450,45 470,75 490,48" fill="#ffd166" />
    <polygon points="550,45 570,75 590,48" fill="#ffb3c6" />
    <polygon points="650,65 670,90 690,62" fill="#d4bbfc" />
    <polygon points="750,68 770,95 790,68" fill="#fecfef" />
    <polygon points="850,55 870,85 890,58" fill="#fca5a5" />
    <polygon points="950,38 970,70 990,43" fill="#ffd166" />
  </svg>
)

export default function PhotosScreen({ onNext }) {
  return (
    <>
      {/* The SVG Bunting */}
      <motion.div
        initial={{ opacity: 1 }}
        className="fixed top-0 left-0 w-full pointer-events-none z-50 flex justify-center"
      >
        <Bunting />
      </motion.div>

      <div className="bg-[#fff8fc] p-7 rounded-[60px] drop-shadow-2xl min-w-48 w-full max-w-110 relative flex flex-col items-center gap-4 my-10 z-10">
        
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-semibold text-accent">
            Some Sweet Moments
          </h2>
          <p className="text-sm text-accent/70 mt-1">(Swipe for more)</p>
        </div>

        <div className="relative p-6 bg-linear-to-b from-white/80 to-violet-200 w-full rounded-[40px] flex items-end justify-center shadow-inner">
          <div>
            <Swiper
              effect="cards"
              grabCursor={true}
              modules={[EffectCards, Autoplay]}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              className="w-53.75 h-70 md:w-59.25 md:h-77.5 drop-shadow-lg"
            >
              {photos.map((src, i) => (
                <SwiperSlide key={i} className="rounded-3xl">
                  <motion.div className="h-full w-full rounded-3xl relative bg-[#ffb3c6] p-1.5 shadow-md">
                    <div className="relative h-full w-full rounded-2xl overflow-hidden border border-white/50 bg-white">
                      
                      <Heart className="absolute top-3 left-3 text-[#ff7494] fill-[#ff7494] w-5 h-5 z-10 drop-shadow-sm" />
                      <Heart className="absolute top-3 right-3 text-[#ff7494] fill-[#ff7494] w-5 h-5 z-10 drop-shadow-sm" />

                      <img loading="lazy" src={src} alt={`Memory ${i + 1}`} className="h-full w-full object-cover" />
                    </div>
                  </motion.div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        <div className="mt-4 flex justify-center">
          <Button onClick={onNext} className="bg-[#ddd6ff] text-accent gap-2">
            <Mail size={18} className="mt-0.5" /> Open My Message
          </Button>
        </div>
        
      </div>
    </>
  )
}