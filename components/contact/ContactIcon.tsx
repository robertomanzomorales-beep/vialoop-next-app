import {
  BriefcaseBusinessIcon,
  Building2Icon,
  CircleAlertIcon,
  CircleCheckIcon,
  LoaderCircleIcon,
  LockKeyholeIcon,
  MailIcon,
  MapPinIcon,
  MessageSquareTextIcon,
  PhoneIcon,
  SendHorizontalIcon,
  UserRoundIcon,
} from "lucide-react";

const icons = {
  user: UserRoundIcon,
  mail: MailIcon,
  building: Building2Icon,
  phone: PhoneIcon,
  message: MessageSquareTextIcon,
  pin: MapPinIcon,
  check: CircleCheckIcon,
  loader: LoaderCircleIcon,
  send: SendHorizontalIcon,
  alert: CircleAlertIcon,
  briefcase: BriefcaseBusinessIcon,
  security: LockKeyholeIcon,
};

type Props = {
  name: keyof typeof icons;
  className?: string;
};

export default function ContactIcon({ name, className }: Props) {
  const Icon = icons[name];
  return <Icon className={className} aria-hidden="true" focusable="false" />;
}
