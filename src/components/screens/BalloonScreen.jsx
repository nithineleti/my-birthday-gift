"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MoveRight } from "lucide-react"
import confetti from "canvas-confetti"
import Button from "../Button"

// Pure CSS/SVG Bunting - This replaces the broken image!
const Bunting = () => (
  <div className="fixed top-0 left-0 w-full z-50 pointer-events-none flex justify-center overflow-hidden h-32 opacity-90">
    <svg viewBox="0 0 1000 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full min-w-[800px] drop-shadow-sm">
      {/* The string */}
      <path d="M-50 20 Q 250 80 500 20 Q 750 80 1050 20" stroke="#ffb3c6" strokeWidth="2" fill="none" />
      {/* The flags */}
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
  </div>
)

export default function BalloonScreen({ onNext }) {
  const [popped, setPopped] = useState([false, false, false, false])
  
  const words = ["You", "are", "a", "Cutiee"]
  
  const balloonColors = [
    "bg-[#ff9a9e]", // pastel pink
    "bg-[#fecfef]", // lighter pink
    "bg-[#ff9a9e]", // pastel pink
    "bg-[#d4bbfc]"  // pastel purple
  ]

  const handlePop = (index, event) => {
    if (popped[index]) return; // Prevent popping twice

    // Get the exact click coordinates to spawn the confetti blast there
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (rect.left + rect.width / 2) / window.innerWidth
    const y = (rect.top + rect.height / 2) / window.innerHeight

    // Paper blast effect!
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { x, y },
      colors: ["#ff9a9e", "#fecfef", "#ffb3c6", "#d4bbfc"],
      ticks: 150,
      gravity: 0.8,
      scalar: 0.8
    })

    const newPopped = [...popped]
    newPopped[index] = true
    setPopped(newPopped)
  }

  const allPopped = popped.every((isPopped) => isPopped)

  return (
    <>
      <Bunting />

      <div className="bg-[#fff8fc] p-7 rounded-[60px] drop-shadow-2xl min-w-48 w-full max-w-110 relative flex flex-col items-center gap-4 my-10 z-10 min-h-[450px]">
        
        <h2 className="text-xl md:text-2xl font-semibold text-secondary mb-10 mt-4 font-comic">
          {allPopped ? "Yay!" : "Pop all 4 balloons"}
        </h2>

        {/* Corrected Balloons & Strings Area */}
        <div className="relative w-full h-60 mt-4 flex justify-center">

          {/* The Strings Fixed (Behind the balloons) */}
          <svg className="absolute top-10 w-full h-48 z-0 pointer-events-none" viewBox="0 0 200 100" preserveAspectRatio="none">
             <path d="M 40,0 Q 100,50 100,100" fill="none" stroke="#a1a1aa" strokeWidth="0.5" />
             <path d="M 80,0 Q 100,50 100,100" fill="none" stroke="#a1a1aa" strokeWidth="0.5" />
             <path d="M 120,0 Q 100,50 100,100" fill="none" stroke="#a1a1aa" strokeWidth="0.5" />
             <path d="M 160,0 Q 100,50 100,100" fill="none" stroke="#a1a1aa" strokeWidth="0.5" />
          </svg>

          {/* The Balloons Fixed (Sitting at the top) */}
          <div className="w-full flex justify-center gap-4 md:gap-6 z-10 px-4">
            {words.map((word, index) => (
              <div key={index} className="w-12 md:w-14 relative flex flex-col items-center">
                
                {!popped[index] ? (
                  // The Unpopped Balloon
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 2.5 + index * 0.2, repeat: Infinity, ease: "easeInOut" }}
                    onClick={(e) => handlePop(index, e)}
                    className={`w-12 h-16 md:w-14 md:h-18 rounded-[50%] cursor-pointer shadow-inner shadow-white/40 ${balloonColors[index]} relative flex justify-center items-end pb-1 hover:scale-110 transition-transform`}
                  >
                    {/* Little balloon knot */}
                    <div className={`w-3 h-3 ${balloonColors[index]} rotate-45 absolute -bottom-1`}></div>
                  </motion.div>
                ) : (
                  // The Revealed Text (after popping)
                  <motion.div 
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 10 }}
                    className="text-lg font-bold text-secondary h-16 flex items-center justify-center text-pink-700"
                  >
                    {word}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Next Button Area */}
        <div className="h-14 w-full flex justify-center mt-auto">
          <AnimatePresence>
            {allPopped && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <Button onClick={onNext} className="bg-[#ffccd3] text-secondary gap-2">
                  Next
                  <MoveRight size={18} className="mt-0.5" />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </>
  )
}