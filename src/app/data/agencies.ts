import ConfettiDigital from "@/app/assets/agency/confetti.png";
import JoyEventosAgency from "@/app/assets/agency/joyeventos.png";
import Light360 from "@/app/assets/agency/light360.jpeg";
import SsEventos from "@/app/assets/agency/sseventos.jpeg";

import { StaticImageData } from "next/image";

export interface Agency {
  id: string;
  name: string;
  logo: StaticImageData | string;
  alt: string;
  website?: string;
}

export const agencies: Agency[] = [
  {
    id: "joy-eventos",
    name: "Joy Eventos",
    logo: JoyEventosAgency,
    alt: "Joy Eventos - Agência de Eventos",
    website: "https://joyeventos.com.br",
  },
  {
    id: "ss-eventos",
    name: "SS eventos",
    logo: SsEventos,
    alt: "SS Eventos - Agência de Eventos",
    website: "https://sseventos.com",
  },
  {
    id: "light-events",
    name: "Light 360",
    logo: Light360,
    alt: "Light 360 - Agência de Eventos",
  },
  {
    id: "confetti-digital",
    name: "Confetti Digital",
    logo: ConfettiDigital,
    alt: "Confetti Digital - Agência de Eventos",
  },
];
