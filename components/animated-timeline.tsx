"use client"

import { useEffect, useState } from "react"
import { ChevronUp, ChevronDown } from "lucide-react"

interface TimelineEvent {
    year: string
    title: string
    description: string
}

interface CompactTimelineProps {
    events: TimelineEvent[]
}

export function CompactTimeline({ events }: CompactTimelineProps) {
    const [activeIndex, setActiveIndex] = useState(0)
    const [isAnimating, setIsAnimating] = useState(false)

    const goTo = (index: number) => {
        if (isAnimating) return
        if (index < 0) index = events.length - 1
        if (index >= events.length) index = 0

        setIsAnimating(true)
        setActiveIndex(index)
        setTimeout(() => setIsAnimating(false), 400)
    }

    // Auto-advance every 4 seconds
    useEffect(() => {
        const timer = setInterval(() => {
            goTo(activeIndex + 1)
        }, 4000)
        return () => clearInterval(timer)
    }, [activeIndex])

    return (
        <div className="h-full flex flex-col">
            {/* Navigation dots on top */}
            <div className="flex justify-center gap-2 mb-6">
                {events.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goTo(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${index === activeIndex
                                ? "bg-primary w-6"
                                : "bg-white/30 hover:bg-white/50"
                            }`}
                    />
                ))}
            </div>

            {/* Main content */}
            <div className="flex-1 flex flex-col justify-center">
                <div
                    key={activeIndex}
                    className="animate-fadeIn"
                >
                    {/* Year */}
                    <div className="text-7xl md:text-8xl font-black text-primary mb-4 animate-slideUp">
                        {events[activeIndex].year}
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                        {events[activeIndex].title}
                    </h3>

                    {/* Description */}
                    <p className="text-white/70 leading-relaxed text-sm md:text-base">
                        {events[activeIndex].description}
                    </p>
                </div>
            </div>

            {/* Arrow navigation */}
            <div className="flex justify-center gap-4 mt-6">
                <button
                    onClick={() => goTo(activeIndex - 1)}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                >
                    <ChevronUp className="w-5 h-5" />
                </button>
                <button
                    onClick={() => goTo(activeIndex + 1)}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                >
                    <ChevronDown className="w-5 h-5" />
                </button>
            </div>

            {/* CSS Animations */}
            <style jsx>{`
        @keyframes slideUp {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        
        .animate-slideUp {
          animation: slideUp 0.4s ease-out forwards;
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>
        </div>
    )
}

export default CompactTimeline
