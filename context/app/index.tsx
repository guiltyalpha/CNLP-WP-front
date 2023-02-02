import { useState, useRef } from "react";
import { createContext } from "use-context-selector";

export const AppContext = createContext<Partial<IAppContext>>({});

export interface IAppContext {
  isBunnerClosed: boolean;
  isMenuOpen: boolean;
  isSubscriptionPopupOpen: boolean;
  prevLocation: React.MutableRefObject<any>;

  setIsBunnerClosed: React.Dispatch<React.SetStateAction<boolean>>;
  setIsMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsSubscriptionPopupOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export const AppProvider = ({ children }: any) => {
  const prevLocation = useRef<any>(null);

  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isBunnerClosed, setIsBunnerClosed] = useState<boolean>(false);

  const [isSubscriptionPopupOpen, setIsSubscriptionPopupOpen] =
    useState<boolean>(false);

  const value = {
    isBunnerClosed,
    isMenuOpen,
    isSubscriptionPopupOpen,
    prevLocation,

    setIsBunnerClosed,
    setIsMenuOpen,
    setIsSubscriptionPopupOpen,
  };

  return (
    <>
      <AppContext.Provider value={value}>{children}</AppContext.Provider>
    </>
  );
};
