"use client";

import { DecorativePattern } from "@/app/components/DecorativePattern";
import { FeatureCard } from "@/app/components/FeatureCard";
import Image from "next/image";

import Hero01 from "@/app/assets/hero/hero-01.png";
import { useEffect, useState } from "react";

const CARDS_COUNT = 3;
const PROGRESS_INTERVAL = 100; // ms
const PROGRESS_INCREMENT = 2; // 2% every 100ms = 5 seconds total

export function ImageActivity() {
  const [activeCard, setActiveCard] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveCard((current) => (current + 1) % CARDS_COUNT);
          return 0;
        }
        return prev + PROGRESS_INCREMENT;
      });
    }, PROGRESS_INTERVAL);

    return () => {
      clearInterval(progressInterval);
    };
  }, []);

  const handleCardClick = (index: number) => {
    setActiveCard(index);
    setProgress(0);
  };

  return (
    <>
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
                  <Image
                    fill
                    src={Hero01}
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
                  <Image
                    fill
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
                  <Image
                    fill
                    src="/data-visualization-dashboard-with-interactive-char.jpg"
                    alt="Data Visualization Dashboard"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="self-stretch border-t border-[#E0DEDB] border-b flex justify-center items-start">
        <DecorativePattern />

        <div className="flex-1 px-0 sm:px-2 md:px-0 flex flex-col md:flex-row justify-center items-stretch gap-0">
          {/* Feature Cards */}
          <FeatureCard
            title="Planeje seus cronogramas"
            description="Organize cada etapa dos seus eventos com clareza e agilidade, em uma linha do tempo visual e colaborativa."
            isActive={activeCard === 0}
            progress={activeCard === 0 ? progress : 0}
            onClick={() => handleCardClick(0)}
          />
          <FeatureCard
            title="Colabore sem desencontros"
            description="Centralize comunicações, arquivos e prazos tudo no mesmo lugar, para que nada se perca nos bastidores."
            isActive={activeCard === 1}
            progress={activeCard === 1 ? progress : 0}
            onClick={() => handleCardClick(1)}
          />
          <FeatureCard
            title="Acompanhe e aprimore resultados"
            description="Visualize o andamento dos projetos e extraia insights valiosos para otimizar prazos e eficiência da equipe."
            isActive={activeCard === 2}
            progress={activeCard === 2 ? progress : 0}
            onClick={() => handleCardClick(2)}
          />
        </div>

        <DecorativePattern />
      </div>
    </>
  );
}
