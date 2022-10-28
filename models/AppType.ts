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
