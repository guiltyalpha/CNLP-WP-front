import { useState } from "react";
import { createContext } from "use-context-selector";
import { DateTime } from "luxon";
import { v4 as uuidv4 } from "uuid";
import { useCookies } from "react-cookie";

import { LoggerService } from "@services";
import { IAnalyticsData } from "@models";
import { analyticService } from "@api";

export const AnalyticsContext = createContext<Partial<IAnalyticsContext>>({});

export interface IAnalyticsContext {
  userData: Partial<IAnalyticsData> | null;
  sendAnalyticsData: (data: IAnalyticsData) => void;
  getUserData: () => Promise<any>;
}

export const AnalyticsProvider = ({ children }: any) => {
  const [cookies, setCookie] = useCookies(["userIp", "userCountry", "_ga"]);
  const [userData, setUserData] = useState<Partial<IAnalyticsData> | null>(
    null
  );

  const sendAnalyticsData = async (data: IAnalyticsData) => {
    try {
      await analyticService.postAnalyticsSendData(data);
    } catch (error) {
      LoggerService.error("Error during send analitycs data", error);
    }
  };

  const getUserData = async () => {
    let ipAddress: any = cookies.userIp;
    let userCountry: any = cookies.userCountry;

    if (!ipAddress) {
      const locationData = await fetch("https://api.country.is");
      const res = await locationData.json();

      ipAddress = res.ip;
      userCountry = res?.country;

      setCookie("userIp", ipAddress, {
        expires: DateTime.now().plus({ minutes: 1440 }).toJSDate(),
      });
      setCookie("userCountry", userCountry, {
        expires: DateTime.now().plus({ minutes: 1440 }).toJSDate(),
      });
    }

    const lang = window?.navigator?.language || undefined;
    let cookieAG = localStorage.getItem("cookie-AG") || undefined;
    const timezone = DateTime.local().offsetNameShort;
    const userAgent = window?.navigator?.userAgent || undefined;
    const fromAddress = document.referrer || "direct";
    const previousPage = undefined;

    if (!cookieAG) {
      const userId = uuidv4();
      localStorage.setItem("cookie-AG", userId);

      cookieAG = userId;
    }

    setUserData({
      cookieAG,
      lang,
      timezone,
      userAgent,
      ipAddress,
      country: userCountry,
      fromAddress,
      previousPage,
    });
  };

  const value = {
    userData,

    sendAnalyticsData,
    getUserData,
  };

  return (
    <AnalyticsContext.Provider value={value}>
      {children}
    </AnalyticsContext.Provider>
  );
};
