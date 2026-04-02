"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import confetti from "canvas-confetti"
import { MoveRight } from "lucide-react"
import Button from "../Button"

export default function MessageScreen({ onNext }) {
    const [opened, setOpened] = useState(false)

    const handleOpen = () => {
        if (!opened) {
            setOpened(true)
            // Fire confetti when the message is opened!
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ["#ff8fab", "#ffb3c6", "#fca5a5", "#e9a8ff", "#ffd166"],
            })
        }
    }

    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="bg-[#fff8fc] p-7 rounded-[60px] drop-shadow-2xl min-w-48 w-full max-w-110 relative flex flex-col items-center gap-4 my-10 z-10"
        >
            <div className="text-center">
                <motion.h2 
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-2xl md:text-3xl font-semibold text-primary text-center font-comic"
                >
                    A Special Message
                </motion.h2>

                <motion.p 
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-primary/70 text-sm mt-1"
                >
                    {opened ? "Scroll to read" : "Tap to open"}
                </motion.p>
            </div>

            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                onClick={handleOpen}
                className={`card relative h-71.25 w-full rounded-[40px] overflow-hidden shadow-inner cursor-pointer transition-all duration-500 bg-linear-to-b from-white/80 to-pink-200 flex items-center justify-center max-w-71.25 ${opened ? 'scale-[1.02] shadow-xl' : 'hover:scale-105'}`}
            >
                {/* The Envelope Cover */}
                <div 
                    className={`cover ${opened ? "opacity-0 scale-110" : "opacity-100"} transition-all duration-700 ease-in-out pointer-events-none absolute inset-0 z-10 bg-[#ffedea]`} 
                />

                {/* The Letter Content */}
                <div 
                    className={`relative px-6 py-6 h-56 overflow-y-auto text-foreground font-medium text-sm md:text-base leading-relaxed transition-opacity duration-700 delay-200 ${opened ? "opacity-100" : "opacity-0"}`}
                >
                    Happy Birthday, Cutiepie! You deserve all the happiness, love, and smiles in the world today and always. You have this special way of making everything around you brighter, your smile, your kindness, and the way you make people feel truly cared for. I hope your day is filled with laughter, surprises, and moments that make your heart happy. You’re truly one of a kind, and I just want you to know how special you are. Keep being the amazing person you are, spreading joy wherever you go. Wishing you endless happiness, success, and all the sweet things life has to offer. 💗
                </div>
            </motion.div>

            {/* The Next Button - Appears after the letter is opened */}
            <AnimatePresence>
                {opened && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1 }} // Slight delay so they notice the letter first
                        className="mt-4"
                    >
                        <Button onClick={onNext} className="bg-[#ffccd3] text-secondary gap-2 px-8">
                            Next
                            <MoveRight size={18} className="mt-0.5" />
                        </Button>
                    </motion.div>
                )}
            </AnimatePresence>

        </motion.div>
    )
}