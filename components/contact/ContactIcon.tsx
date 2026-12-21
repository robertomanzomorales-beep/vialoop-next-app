import { BriefcaseIcon } from "@phosphor-icons/react/dist/ssr/Briefcase";
import { BuildingsIcon } from "@phosphor-icons/react/dist/ssr/Buildings";
import { ChatTeardropTextIcon } from "@phosphor-icons/react/dist/ssr/ChatTeardropText";
import { CheckCircleIcon } from "@phosphor-icons/react/dist/ssr/CheckCircle";
import { EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr/EnvelopeSimple";
import { MapPinIcon } from "@phosphor-icons/react/dist/ssr/MapPin";
import { PaperPlaneTiltIcon } from "@phosphor-icons/react/dist/ssr/PaperPlaneTilt";
import { PhoneIcon } from "@phosphor-icons/react/dist/ssr/Phone";
import { ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr/ShieldCheck";
import { SpinnerGapIcon } from "@phosphor-icons/react/dist/ssr/SpinnerGap";
import { UserIcon } from "@phosphor-icons/react/dist/ssr/User";
import { WarningCircleIcon } from "@phosphor-icons/react/dist/ssr/WarningCircle";

const icons = {
  user: UserIcon,
  mail: EnvelopeSimpleIcon,
  building: BuildingsIcon,
  phone: PhoneIcon,
  message: ChatTeardropTextIcon,
  pin: MapPinIcon,
  check: CheckCircleIcon,
  loader: SpinnerGapIcon,
  send: PaperPlaneTiltIcon,
  alert: WarningCircleIcon,
  briefcase: BriefcaseIcon,
  security: ShieldCheckIcon,
};

type Props = {
  name: keyof typeof icons;
  weight?: "regular" | "duotone";
  className?: string;
};

export default function ContactIcon({ name, weight = "regular", className }: Props) {
  const Icon = icons[name];
  return <Icon weight={weight} className={className} aria-hidden="true" focusable="false" />;
}
