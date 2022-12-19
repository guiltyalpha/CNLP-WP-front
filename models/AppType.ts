import type { AppProps } from "next/app";
import { EmotionCache } from "@emotion/react";

export type TThemne = "dark" | "light";
export type TWallet = "Metamask" | "WalletConnect";

export interface IWaleltPopup {
  status: boolean
  chainId: number | null | undefined
}

export interface IAppState {
  theme: TThemne
  isMenuOpen: boolean
  isBunnerClosed: boolean
  isWalletPopupOpen: IWaleltPopup
}

export interface MyAppProps extends AppProps {
  emotionCache?: EmotionCache
}

export interface ISocials {
  color?: string
  align?: "left" | "right"
  size: string
  instagram?: string | null
  telegram?: string | null
  discord?: string | null
  twitter?: string | null
  web?: string | null
  facebook?: string | null
  reddit?: string | null
  youtube?: string | null
  medium?: string | null
  github?: string | null
  linkedin?: string | null
  type: "primary" | "secondary"
  tiktok?: string | null
}
