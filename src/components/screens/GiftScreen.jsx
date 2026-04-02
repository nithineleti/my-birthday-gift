"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { RotateCcw } from "lucide-react"
import confetti from "canvas-confetti"
import Button from "../Button"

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

export default function GiftScreen() {
  const [opened, setOpened] = useState(false)

  const handleOpen = () => {
    setOpened(true)
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#ff8fab", "#ffb3c6", "#fca5a5", "#e9a8ff", "#ffd166"],
    })
  }

  return (
    <>
      {/* Background Bunting */}
      <motion.div initial={{ opacity: 1 }} className="fixed top-0 left-0 w-full pointer-events-none z-50 flex justify-center">
        <Bunting />
      </motion.div>

      {/* Main Screen: The Gift Box */}
      <div className="bg-[#fff8fc] p-7 rounded-[60px] drop-shadow-2xl min-w-48 w-full max-w-110 relative flex flex-col items-center justify-center gap-4 my-10 z-10 min-h-[400px]">
        <motion.h2 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl md:text-3xl font-semibold text-secondary font-comic"
        >
          One Last Thing...
        </motion.h2>

        <motion.div
          onClick={handleOpen}
          className="cursor-pointer flex flex-col items-center mt-6"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="bg-pink-100/50 p-6 rounded-[40px] shadow-inner flex items-center justify-center text-7xl"
          >
            {/* Using a Large Gift Emoji instead of an external image to guarantee it loads */}
            🎁
          </motion.div>
          <p className="text-pink-400 text-sm mt-4 font-medium">Tap the gift</p>
        </motion.div>
      </div>

      {/* The Final Modal Overlay (Appears when clicked) */}
      <AnimatePresence>
        {opened && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: "spring", bounce: 0.5 }}
              className="bg-linear-to-b from-white to-[#fff0f3] p-8 rounded-[50px] shadow-2xl flex flex-col items-center text-center max-w-sm w-full"
            >
              
              {/* Cute ASCII Cat placeholder - Guaranteed to work immediately! */}
              <motion.div 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
                className="text-primary/70 font-mono text-xl md:text-2xl mb-6 flex flex-col items-center"
              >
                <span>/\_/\</span>
                <span>( o.o )</span>
                <span> &gt; ^ &lt;</span>
              </motion.div>
              
              <h3 className="text-xl font-bold text-secondary mb-2">Lots of love for you ❤️</h3>
              <p className="text-sm text-secondary/80 mb-8 font-medium">
                Once again, Happy Birthday! Hope you loved your surprise.
              </p>
              
              {/* Replay Button restarts the whole app */}
              <Button onClick={() => window.location.reload()} className="bg-white/80 border border-pink-200 text-secondary gap-2 shadow-sm font-semibold">
                <RotateCcw size={18} className="mt-0.5" /> Replay
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}