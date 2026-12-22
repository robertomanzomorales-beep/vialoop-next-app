import {
  ArrowRightIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  LoaderCircleIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "lucide-react";

const icons = {
  mail: MailIcon,
  phone: PhoneIcon,
  pin: MapPinIcon,
  check: CircleCheckIcon,
  loader: LoaderCircleIcon,
  arrow: ArrowRightIcon,
  alert: CircleAlertIcon,
};

type Props = {
  name: keyof typeof icons;
  className?: string;
};

export default function ContactIcon({ name, className }: Props) {
  const Icon = icons[name];
  return <Icon className={className} aria-hidden="true" focusable="false" />;
}
