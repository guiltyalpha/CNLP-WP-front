import { isMobile } from "react-device-detect";

export interface IMenuLink {
  id: number;
  path: string;
  title: string;
  disabled: boolean;
  type: "self" | "redirect";
}

export const PRODUCTS_LINKS: IMenuLink[] = [
  {
    id: 1,
    path: `${process.env.NEXT_PUBLIC_MAIN_SITE_DOMEN}/alpha-launcher`,
    title: "AlphaLauncher",
    disabled: false,
    type: "self",
  },
  {
    id: 4,
    path: `${process.env.NEXT_PUBLIC_MAIN_SITE_DOMEN}/dashboard`,
    title: "Launcher Dashboard",
    disabled: isMobile,
    type: "self",
  },
  {
    id: 3,
    path: `${process.env.NEXT_PUBLIC_MAIN_SITE_DOMEN}/quest`,
    title: "AlphaQuest",
    disabled: false,
    type: "self",
  },
];

export const KNOWLEDGE_BASE_LINKS: IMenuLink[] = [
  {
    id: 3,
    path: "/",
    title: "Blog",
    disabled: false,
    type: "self",
  },
  {
    id: 5,
    path: "https://go.alphaguilty.io/youtube",
    title: "Videos",
    disabled: false,
    type: "redirect",
  },
  {
    id: 1,
    path: "https://go.alphaguilty.io/getintouch",
    title: "AlphaLabs",
    disabled: false,
    type: "redirect",
  },
];
