"use client"

interface InfiniteSliderProps {
    items: { year: string; text: string }[]
    speed?: number
}

export function InfiniteSlider({ items, speed = 30 }: InfiniteSliderProps) {
    // Duplicate items for seamless loop
    const duplicatedItems = [...items, ...items, ...items]

    return (
        <div className="relative overflow-hidden py-4">
            {/* Gradient masks */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10" />

            {/* Sliding track */}
            <div
                className="flex gap-6 animate-scroll"
                style={{
                    animationDuration: `${speed}s`,
                }}
            >
                {duplicatedItems.map((item, index) => (
                    <div
                        key={`${item.year}-${index}`}
                        className="flex-shrink-0 flex items-center gap-3 bg-gray-50 rounded-2xl px-6 py-4 border border-gray-100 hover:border-primary hover:shadow-lg transition-all group"
                    >
                        <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center group-hover:bg-primary transition-colors">
                            <span className="text-sm font-bold text-white">{item.year}</span>
                        </div>
                        <p className="text-gray-700 font-medium whitespace-nowrap">{item.text}</p>
                    </div>
                ))}
            </div>

            <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
        
        .animate-scroll {
          animation: scroll linear infinite;
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
        </div>
    )
}

export default InfiniteSlider
