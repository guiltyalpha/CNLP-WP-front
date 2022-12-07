import {
  useEffect,
  useRef,
} from "react";
import { useContextSelector } from "use-context-selector";

import Router, { useRouter } from "next/router";

import { AnalyticsContext } from "@context";

import {
  Icons,
  Sidebar,
  Scroll,
  Header,
  Footer,
  CookiePopup,
  SubscriptionPopup,
} from "@components";
import { pageName } from "@services";

import st from "./app.module.css";

type Props = {
  children: any
}

export const App = ({
  children
}: Props) => {
  const router = useRouter();
  const scrollTo = useRef(null);
  const prevPathAll = useRef<any>(null);
  const firstTime = useRef<boolean>(true);
  const prevPath = useRef("");
  const prevSubPath = useRef("");

  const userData = useContextSelector(AnalyticsContext, state => state.userData);
  const getUserData = useContextSelector(AnalyticsContext, state => state.getUserData);

  const sendAnalyticsData = useContextSelector(AnalyticsContext, state => state.sendAnalyticsData);

  useEffect(() => {
    document.body.dataset.theme = "dark";
  }, []);

  const handleRouteStartChange = () => {
    prevPathAll.current = router;
    prevPath.current = window.location.pathname.split("/")[1];
    prevSubPath.current = window.location.pathname.split("/")[2];
  };

  const handleRouteCompleteChange = () => {
    const currentLocation = window.location.pathname.split("/")[1];
    const currentSubLocation = window.location.pathname.split("/")[2];

    if(sendAnalyticsData) {
      sendAnalyticsData({
        ...userData,
        type: "Page Visit",
        currentPageName: pageName(router),
        previousPage: pageName(prevPathAll.current),
      });
    }

    if(prevSubPath.current !== currentSubLocation) {
      (scrollTo as any).current(0);
    }

    if(prevPath.current === currentLocation) {
      return;
    }

    (scrollTo as any).current(0);
  };

  useEffect(() => {
    if(!getUserData) {
      return;
    }

    getUserData();
  }, []);

  useEffect(() => {
    if(userData && sendAnalyticsData && firstTime.current) {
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

      <div className={ st.wrapper }>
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
