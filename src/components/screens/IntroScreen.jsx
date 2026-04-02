"use client"

import { motion } from "framer-motion"
import { Gift } from "lucide-react"
import Button from "../Button"

export default function IntroScreen({ onNext }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="bg-[#fff8fc] p-7 rounded-[60px] drop-shadow-2xl min-w-48 w-full max-w-110 relative flex flex-col items-center gap-4 z-10"
        >
            <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="relative h-44 md:h-52 bg-linear-to-b from-white/80 to-pink-200 w-full rounded-[40px] flex items-end justify-center shadow-inner overflow-hidden"
            >
                <motion.img
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4, type: "spring", bounce: 0.5 }}
                    loading="lazy"
                    src="/gifs/intro.gif"
                    alt="Cute"
                    className="w-26 md:w-32"
                />
            </motion.div>

            <div className="text-center">
                <motion.h1 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className="text-2xl md:text-3xl font-semibold text-primary drop-shadow leading-tight will-change-transform"
                    style={{
                        filter: "drop-shadow(0 0 20px rgba(255,105,180,0.4))",
                    }}>
                    A Cutiepie was born today, 20 years ago!
                </motion.h1>
                
                <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.5 }}
                    className="mt-4 text-foreground will-change-transform"
                >
                    Yes, it’s YOU! A little surprise awaits...
                </motion.p>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="mt-4 w-full flex justify-center"
            >
                <Button
                    onClick={() => {
                        onNext?.()
                    }}
                    className="bg-[#f1caeb] text-primary gap-2"
                >
                    <Gift size={20} className="mb-0.5" />
                    Start the surprise
                </Button>
            </motion.div>
        </motion.div >
    )
}