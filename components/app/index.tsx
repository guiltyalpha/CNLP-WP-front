import { useEffect, useRef, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import { DateTime } from "luxon";

import Router, { useRouter } from "next/router";

import { AnalyticsContext, AppContext } from "@context";

import {
  Icons,
  Sidebar,
  Scroll,
  Header,
  Banner,
  Footer,
  CookiePopup,
  SubscriptionPopup,
} from "@components";
import { pageName } from "@services";

import { bunnerDayEnd } from "@models";

import st from "./app.module.css";

type Props = {
  children: any;
};

export const App = ({ children }: Props) => {
  const router = useRouter();
  const scrollTo = useRef(null);
  const prevLocation = useContextSelector(
    AppContext,
    (state) => state.prevLocation
  );
  const isBunnerClosed = useContextSelector(
    AppContext,
    (state) => state.isBunnerClosed
  );
  const firstTime = useRef<boolean>(true);
  const prevPath = useRef("");
  const prevSubPath = useRef("");

  const userData = useContextSelector(
    AnalyticsContext,
    (state) => state.userData
  );
  const getUserData = useContextSelector(
    AnalyticsContext,
    (state) => state.getUserData
  );

  const sendAnalyticsData = useContextSelector(
    AnalyticsContext,
    (state) => state.sendAnalyticsData
  );

  const isShowBunner = useMemo(() => {
    const endDateTimestamp = DateTime.fromISO(bunnerDayEnd);
    const today = DateTime.now();
    const dayDifference = Math.ceil(endDateTimestamp.diff(today, "days").days);

    return dayDifference > 0;
  }, []);

  useEffect(() => {
    document.body.dataset.theme = "dark";
  }, []);

  const handleRouteStartChange = () => {
    if (prevLocation) {
      prevLocation.current = router;
    }

    prevPath.current = window.location.pathname.split("/")[1];
    prevSubPath.current = window.location.pathname.split("/")[2];
  };

  const handleRouteCompleteChange = () => {
    const currentLocation = window.location.pathname.split("/")[1];
    const currentSubLocation = window.location.pathname.split("/")[2];

    if (sendAnalyticsData) {
      const prevLocationValue = prevLocation?.current || null;

      sendAnalyticsData({
        ...userData,
        type: "Page Visit",
        currentPageName: pageName(router),
        previousPage: pageName(prevLocationValue),
      });
    }

    if (prevSubPath.current !== currentSubLocation) {
      (scrollTo as any).current(0);
    }

    if (prevPath.current === currentLocation) {
      return;
    }

    (scrollTo as any).current(0);
  };

  useEffect(() => {
    if (!getUserData) {
      return;
    }

    getUserData();
  }, []);

  useEffect(() => {
    if (userData && sendAnalyticsData && firstTime.current) {
      sendAnalyticsData({
        ...userData,
        type: "Page Visit",
        currentPageName: pageName(router),
        previousPage: undefined,
      });

      firstTime.current = false;
    }

    Router.events.on("routeChangeStart", handleRouteStartChange);
    Router.events.on("routeChangeComplete", handleRouteCompleteChange);

    return () => {
      router.events.off("routeChangeStart", handleRouteStartChange);
      router.events.off("routeChangeComplete", handleRouteCompleteChange);
    };
  }, [userData, router]);

  return (
    <>
      <Icons />
      <CookiePopup />

      <div className={st.wrapper}>
        <SubscriptionPopup />
        {!isBunnerClosed && isShowBunner && <Banner />}

        <Header />

        <div className={st["content-wrapper"]}>
          {!router.pathname.includes("whitelisting") && <Sidebar />}

          <div className={st.content}>
            <Scroll scrollTo={scrollTo}>
              {children}

              {!router.pathname.includes("whitelisting") && <Footer />}
            </Scroll>
          </div>
        </div>
      </div>
    </>
  );
};
