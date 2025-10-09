"use client";

import { useState } from "react";

export function ImageActivity() {
  const [activeCard, setActiveCard] = useState(0);

  return (
    <div className="w-full max-w-[960px] lg:w-[960px] pt-2 sm:pt-4 pb-6 sm:pb-8 md:pb-10 px-2 sm:px-4 md:px-6 lg:px-11 flex flex-col justify-center items-center gap-2 relative z-5 my-8 sm:my-12 md:my-16 lg:my-16 mb-0 lg:pb-0">
      <div className="w-full max-w-[960px] lg:w-[960px] h-[200px] sm:h-[280px] md:h-[450px] lg:h-[695.55px] bg-white shadow-[0px_0px_0px_0.9056603908538818px_rgba(0,0,0,0.08)] overflow-hidden rounded-[6px] sm:rounded-[8px] lg:rounded-[9.06px] flex flex-col justify-start items-start">
        {/* Dashboard Content */}
        <div className="self-stretch flex-1 flex justify-start items-start">
          {/* Main Content */}
          <div className="w-full h-full flex items-center justify-center">
            <div className="relative w-full h-full overflow-hidden">
              {/* Product Image 1 - Plan your schedules */}
              <div
                className={`absolute inset-0 transition-all duration-500 ease-in-out ${
                  activeCard === 0 ? "opacity-100 scale-100 blur-0" : "opacity-0 scale-95 blur-sm"
                }`}
              >
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dsadsadsa.jpg-xTHS4hGwCWp2H5bTj8np6DXZUyrxX7.jpeg"
                  alt="Schedules Dashboard - Customer Subscription Management"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Product Image 2 - Data to insights */}
              <div
                className={`absolute inset-0 transition-all duration-500 ease-in-out ${
                  activeCard === 1 ? "opacity-100 scale-100 blur-0" : "opacity-0 scale-95 blur-sm"
                }`}
              >
                <img
                  src="/analytics-dashboard-with-charts-graphs-and-data-vi.jpg"
                  alt="Analytics Dashboard"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Product Image 3 - Data visualization */}
              <div
                className={`absolute inset-0 transition-all duration-500 ease-in-out ${
                  activeCard === 2 ? "opacity-100 scale-100 blur-0" : "opacity-0 scale-95 blur-sm"
                }`}
              >
                <img
                  src="/data-visualization-dashboard-with-interactive-char.jpg"
                  alt="Data Visualization Dashboard"
                  className="w-full h-full object-contain" // Changed from object-cover to object-contain to preserve landscape aspect ratio
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
