// import OneSignal from "react-onesignal";
import {
  useEffect,
  useRef,
  // useMemo,
} from "react";
// import { useContextSelector } from "use-context-selector";
// import { useAccount } from "wagmi";
// import { v4 as uuidv4 } from "uuid";
// import { DateTime } from "luxon";

import Router, { useRouter } from "next/router";

// import { pageName } from "@services";

// import { AnalyticsContext, AppContext } from "@context";

import {
  Icons,
  Sidebar,
  Scroll,
  Header,
  Footer,
  // Banner,
  CookiePopup,
  SubscriptionPopup,
  // WalletsPopup,
} from "@components";

import st from "./app.module.css";

// let firstTime = true;

type Props = {
  children: any
}

export const App = ({
  children
}: Props) => {
  const router = useRouter();
  const scrollTo = useRef(null);
  const prevPath = useRef("");
  const prevSubPath = useRef("");

  // const { address, connector } = useAccount();

  // const analyticsData = useContextSelector(AnalyticsContext, state => state.analyticsData);
  // const sendAnalyticsData = useContextSelector(AnalyticsContext, state => state.sendAnalyticsData);
  // const setUserIdentify = useContextSelector(AnalyticsContext, state => state.setUserIdentify);
  // const getUserData = useContextSelector(AnalyticsContext, state => state.getUserData);

  // const theme = useContextSelector(AppContext, state => state.theme);
  // const isBunnerClosed = useContextSelector(AppContext, state => state.isBunnerClosed);
  // const isWalletConnected = useContextSelector(AppContext, state => state.isWalletConnected);

  // const sendAnalityc = async () => {
  //   if(!sendAnalyticsData) {
  //     return;
  //   }

  //   if(firstTime && getUserData) {
  //     const data = await getUserData();
  //     const analyticsData = { ...data, type: "Page Visit", currentPageName: pageName(router.pathname) };

  //     sendAnalyticsData(analyticsData);

  //     firstTime = false;

  //     return;
  //   }

  //   sendAnalyticsData({ ...analyticsData, type: "Page Visit", currentPageName: pageName(router.pathname) });
  // };

  // const dayX = useMemo(() => {
  //   const endDateTimestamp = DateTime.fromISO("2022-09-08");
  //   const today = DateTime.now();
  //   const dayDifference = Math.ceil(endDateTimestamp.diff(today, "days").days);

  //   return dayDifference > 0;
  // }, []);

  // useEffect(() => {
  //   document.body.dataset.theme = theme;
  // }, [theme]);
  useEffect(() => {
    document.body.dataset.theme = "dark";
  }, []);

  // useEffect(() => {
  //   const cookieAG = localStorage.getItem("cookie-AG");

  //   if(!cookieAG) {
  //     const userId = uuidv4();
  //     localStorage.setItem("cookie-AG", userId);

  //     if(setUserIdentify) {
  //       setUserIdentify(userId);
  //     }
  //   }

  //   (async () => {
  //     if(process && process.env && process.env.NEXT_PUBLIC_ONE_SIGNAL) {
  //       await OneSignal.init({ appId: process.env.NEXT_PUBLIC_ONE_SIGNAL });

  //       OneSignal.on("subscriptionChange", async (isSubscribed) => {
  //         if(isSubscribed && getUserData && sendAnalyticsData) {
  //           const data = await getUserData();
  //           const userId = await OneSignal.getUserId();
  //           const analyticsData = { ...data, type: "Push Notification Subs", pushNotofocationId: userId };

  //           sendAnalyticsData(analyticsData);
  //         }
  //       });
  //     }
  //   })();
  // }, []);

  // useEffect(() => {
  //   if(isWalletConnected && sendAnalyticsData) {
  //     const cookieAG = localStorage.getItem("cookie-AG");
  //     const walletAddress = address;
  //     const walletType = connector?.name;

  //     sendAnalyticsData({ cookieAG, type: "Wallet Connect", walletAddress, walletType });
  //   }
  // }, [isWalletConnected]);

  const handleRouteStartChange = () => {
    prevPath.current = window.location.pathname.split("/")[1];
    prevSubPath.current = window.location.pathname.split("/")[2];
  };

  const handleRouteCompleteChange = () => {
    const currentLocation = window.location.pathname.split("/")[1];
    const currentSubLocation = window.location.pathname.split("/")[2];

    if(prevSubPath.current !== currentSubLocation) {
      (scrollTo as any).current(0);
    }

    if(prevPath.current === currentLocation) {
      return;
    }

    (scrollTo as any).current(0);
  };

  useEffect(() => {
    Router.events.on("routeChangeStart", handleRouteStartChange);
    Router.events.on("routeChangeComplete", handleRouteCompleteChange);

    return () => {
      router.events.off("routeChangeStart", handleRouteStartChange);
      router.events.off("routeChangeComplete", handleRouteCompleteChange);
    };
  }, []);

  // useEffect(() => {
  //   Move to global change page event -> Router.events.on( "routeChangeComplete",
  //   sendAnalityc();
  // }, [router.pathname]);

  return (
    <>
      <Icons />
      <CookiePopup />

      <div className={ st.wrapper }>
        {/* { !isBunnerClosed && dayX && <Banner /> } */}
        {/* <WalletsPopup /> */}
        <SubscriptionPopup />

        <Header />

        <div className={ st["content-wrapper"] }>
          { !router.pathname.includes("whitelisting") && <Sidebar /> }

          <div className={ st.content }>
            <Scroll scrollTo={ scrollTo }>
              { children }

              { !router.pathname.includes("whitelisting") && <Footer /> }
            </Scroll>
          </div>
        </div>
      </div>
    </>
  );
};
