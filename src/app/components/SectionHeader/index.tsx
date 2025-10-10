import { Badge } from "../Badge";

import { ReactNode } from "react";

interface SectionHeaderProps {
  badgeIcon: ReactNode;
  badgeText: string;
  title: string;
  description: string | ReactNode;
  className?: string;
}

export function SectionHeader({
  badgeIcon,
  badgeText,
  title,
  description,
  className = "",
}: SectionHeaderProps) {
  return (
    <div
      className={`self-stretch px-4 sm:px-6 md:px-24 py-8 sm:py-12 md:py-16 border-b border-[rgba(55,50,47,0.12)] flex justify-center items-center gap-6 ${className}`}
    >
      <div className="w-full max-w-[586px] px-4 sm:px-6 py-4 sm:py-5 overflow-hidden rounded-lg flex flex-col justify-start items-center gap-3 sm:gap-4 shadow-none">
        <Badge icon={badgeIcon} text={badgeText} />

        <div className="w-full max-w-[472.55px] text-center flex justify-center flex-col text-[#49423D] text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold leading-tight md:leading-[60px] font-sans tracking-tight">
          {title}
        </div>

        <div className="self-stretch text-center text-[#605A57] text-sm sm:text-base font-normal leading-6 sm:leading-7 font-sans">
          {description}
        </div>
      </div>
    </div>
  );
}
