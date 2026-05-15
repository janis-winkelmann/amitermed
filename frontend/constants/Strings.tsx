import { Discord, Github, Telegram } from "@/assests/socials";
import { SocialIcon } from 'react-social-icons'
import {
  Fan,
  Gauge,
  Globe2,
  Info,
  KeySquare,
  Layers,
  ScrollText,
  Settings,
  Sparkles,
  Ticket,
} from "lucide-react";

export interface dashboardSidebarOptionsTypes {
  icon: JSX.Element;
  title: string;
  linkName: string;
  linkOpenInNewTab?: boolean;
  badge?: {
    title: string;
    icon: JSX.Element;
  };
}

export interface LinksPageDataTypes {
  id: number;
  title: string;
  name: string;
  icon: JSX.Element;
}

export const AdminSidebarOptions: dashboardSidebarOptionsTypes[] = [
  {
    icon: <Gauge size={18} />,
    title: "Dashboard",
    linkName: "/dashboard",
  },
  {
    icon: <Layers size={18} />,
    title: "My Links",
    linkName: "/dashboard/links",
    badge: {
      icon: <Sparkles size={10} />,
      title: "New",
    },
  },
];

export const LinksPageData: LinksPageDataTypes[] = [
  {
    id: 1,
    title: "discord",
    name: "Discord",
    icon: <SocialIcon network="discord" bgColor="#FFFFFF00" />,
  },
  {
    id: 2,
    title: "github",
    name: "Github",
    icon: <SocialIcon network="github" bgColor="#FFFFFF00" />,
  },
  {
    id: 3,
    title: "telegram",
    name: "Telegram",
    icon: <SocialIcon network="telegram" bgColor="#FFFFFF00" />,
  },
  {
    id: 4,
    title: "twitch",
    name: "Twitch",
    icon: <SocialIcon network="twitch" bgColor="#FFFFFF00" />,
  },
  {
    id: 5,
    title: "instagram",
    name: "Instagram",
    icon: <SocialIcon network="instagram" bgColor="#FFFFFF00" />,
  },
  {
    id: 6,
    title: "twitter",
    name: "Twitter",
    icon: <SocialIcon network="twitter" bgColor="#FFFFFF00" />,
  },
];
