import { IconEventsActions } from "@/app/assets/svgs";
import { DecorativePattern } from "@/app/components/DecorativePattern";
import { SectionHeader } from "@/app/components/SectionHeader";
import { agencies } from "@/app/data/agencies";
import Image from "next/image";

export function Agencies() {
  return (
    <div className="w-full border-b border-[rgba(55,50,47,0.12)] flex flex-col justify-center items-center">
      <SectionHeader
        badgeText="Eventu em ação"
        badgeIcon={<IconEventsActions />}
        title="Usada por quem faz acontecer"
        description={
          <>
            Quem vive de eventos escolhe a Eventu
            <br className="hidden sm:block" />
            para planejar, gerenciar e entregar com eficiência.
          </>
        }
      />

      <div className="self-stretch border-[rgba(55,50,47,0.12)] flex justify-center items-start border-t border-b-0">
        <DecorativePattern />

        <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-4 gap-0 border-l border-r border-[rgba(55,50,47,0.12)]">
          {agencies.map((agency) => {
            return (
              <div
                key={agency.id}
                className="h-24 xs:h-28 sm:h-32 md:h-36 lg:h-40 flex justify-center items-center gap-1 xs:gap-2 sm:gap-3 border-b border-[rgba(227,226,225,0.5)] border-l"
              >
                <div className="w-6 h-6 xs:w-7 xs:h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 relative overflow-hidden rounded-full">
                  <Image
                    src={agency.logo}
                    fill
                    alt={agency.alt}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="text-center flex justify-center flex-col text-[#37322F] text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl font-medium leading-tight md:leading-9 font-sans">
                  {agency.name}
                </div>
              </div>
            );
          })}
        </div>

        <DecorativePattern />
      </div>
    </div>
  );
}
