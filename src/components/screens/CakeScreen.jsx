"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import confetti from "canvas-confetti"
import { Flame, MoveRight, Wand2 } from "lucide-react" 
import Button from "../Button"

const confettiColors = ["#ff8fab", "#ffb3c6", "#fca5a5", "#e9a8ff", "#ffd166"];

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

export default function CakeScreen({ onNext }) {
  const [step, setStep] = useState(0) 

  const handleDecorate = () => setStep(1)

  const lightCandle = () => {
    if (step === 2) return
    setStep(2)
    setTimeout(() => burst(), 600);
  }

  const burst = () => {
    confetti({ particleCount: 80, spread: 90, origin: { y: 0.6 }, colors: confettiColors })
  }

  return (
    <>
      {/* The Animated SVG Bunting */}
      <AnimatePresence>
        {step >= 1 && (
          <motion.div
            initial={{ y: -150, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", bounce: 0.4, duration: 1 }}
            className="fixed top-0 left-0 w-full pointer-events-none z-50 flex justify-center"
          >
            <Bunting />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-[#fff8fc] p-7 rounded-[60px] drop-shadow-2xl min-w-48 w-full max-w-110 relative flex flex-col items-center gap-4 my-10 z-10">
        <motion.div className="relative z-10 left-0 w-full text-center text-3xl md:text-4xl font-semibold text-secondary drop-shadow leading-tight px-4 will-change-transform"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={step === 2 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 1, ease: "easeOut", delay: step === 2 ? 0.5 : 0 }}
        >
          Happy Birthday, Cutiepiee!
        </motion.div>

        <div className="relative flex flex-col items-center gap-8 w-full">
          <div className="relative h-72 bg-linear-to-b from-white/80 to-rose-200 w-full flex items-end justify-center rounded-[40px] shadow-inner pb-10">
            <Cake lit={step === 2} /> 
          </div>

          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="decorate" exit={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.5, ease: "easeOut" }}>
                <Button onClick={handleDecorate} className="bg-[#ffccd3] text-secondary gap-2">
                  <Wand2 size={18} className="mb-0.5" /> Decorate
                </Button>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div key="light" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.5, ease: "easeOut" }}>
                <Button onClick={lightCandle} className="bg-[#ffccd3] text-secondary gap-2">
                  <Flame size={18} className="mb-0.5" /> Light the Candle
                </Button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="next" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1, transition: { duration: 0.5, delay: 2 } }} transition={{ duration: 0.5, ease: "easeOut" }}>
                <Button onClick={onNext} className="bg-[#ffccd3] text-secondary gap-2">
                  Pop the Balloons <MoveRight size={18} className="mt-0.5" />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  )
}

function Cake({ lit }) {
  return (
    <div className="flex flex-col items-center">
      <div className="cake">
        <div className="plate"></div>
        <div className="layer layer-bottom"></div>
        <div className="layer layer-middle"></div>
        <div className="layer layer-top"></div>
        <div className="icing"></div>
        <div className="drip drip1"></div>
        <div className="drip drip2"></div>
        <div className="drip drip3"></div>
        <div className="candle">
          {lit && <motion.div initial={{ opacity: 0, scaleY: 0.2, y: 10 }} animate={{ opacity: 1, scaleY: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1.0] }} className="flame"></motion.div>}
        </div>
      </div>
    </div>
  )
}