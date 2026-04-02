"use client"

import { motion } from "framer-motion"
import { useEffect } from "react"

export default function LoaderScreen({ onDone }) {

    useEffect(() => {   
        const timer = setTimeout(() => {
            onDone?.()
        }, 3000)
        return () => clearTimeout(timer)
    }, [onDone])

    return (
        <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }} // Smooth exit when transitioning to IntroScreen
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center justify-center will-change-transform"
        >
            {/* The Cake Emoji - Added a continuous gentle bounce */}
            <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="text-6xl md:text-7xl will-change-transform drop-shadow-md"
            >
                🎂
            </motion.div>

            {/* Loading Text */}
            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="my-6 text-xl md:text-2xl font-semibold text-primary text-center font-comic tracking-wide"
            >
                Loading your birthday surprise...
            </motion.p>

            {/* Cute Little Progress Dots */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="flex gap-2 mt-2"
            >
                {[0, 1, 2].map((i) => (
                    <motion.div
                        key={i}
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                        className="w-2 h-2 bg-pink-400 rounded-full"
                    />
                ))}
            </motion.div>

        </motion.div>
    )
}