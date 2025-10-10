import { BentoIcon } from "@/app/assets/svgs/bento";
import { SectionHeader } from "@/app/components/SectionHeader";

export function Bento() {
  return (
    <div className="w-full border-b border-[rgba(55,50,47,0.12)] flex flex-col justify-center items-center">
      <SectionHeader
        badgeText="Benefícios principais"
        badgeIcon={<BentoIcon />}
        title="Planejar ficou simples."
        description={
          <>
            Conecte todos os aspectos do seu evento
            <br className="hidden sm:block" />
            da ideia ao grande dia em um só lugar.
          </>
        }
      />
    </div>
  );
}
