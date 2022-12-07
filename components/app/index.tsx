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
  const prevPathAll = useRef("");
  const prevPath = useRef("");
  const prevSubPath = useRef("");

  const userData = useContextSelector(AnalyticsContext, state => state.userData);
  const getUserData = useContextSelector(AnalyticsContext, state => state.getUserData);

  const sendAnalyticsData = useContextSelector(AnalyticsContext, state => state.sendAnalyticsData);

  useEffect(() => {
    document.body.dataset.theme = "dark";
  }, []);

  const handleRouteStartChange = () => {
    prevPathAll.current = window.location.pathname;
    prevPath.current = window.location.pathname.split("/")[1];
    prevSubPath.current = window.location.pathname.split("/")[2];
  };

  const handleRouteCompleteChange = () => {
    const currentLocationAll = window.location.pathname;
    const currentLocation = window.location.pathname.split("/")[1];
    const currentSubLocation = window.location.pathname.split("/")[2];

    // console.log("userData: ", userData);

    // console.log("currentLocation: ", currentLocation);
    pageName(currentLocation);
    // console.log("prevPath.current: ", prevPath.current);
    pageName(prevPath.current);

    // if(sendAnalyticsData) {
    //   sendAnalyticsData({
    //     ...userData,
    //     type: "Page Visit",
    //     currentPageName: pageName(location.pathname),
    //     previousPage: pageName(prevLocationValue),
    //   });
    // }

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
    if(userData && sendAnalyticsData) {
      console.log(router);

      // console.log({
      //   ...userData,
      //   type: "Page Visit",
      //   currentPageName: "direct",
      //   previousPage: undefined,
      // });

      // sendAnalyticsData({
      //   ...userData,
      //   type: "Page Visit",
      //   currentPageName: "direct",
      //   previousPage: undefined,
      // });
    }

    Router.events.on("routeChangeStart", handleRouteStartChange);
    Router.events.on("routeChangeComplete", handleRouteCompleteChange);

    return () => {
      router.events.off("routeChangeStart", handleRouteStartChange);
      router.events.off("routeChangeComplete", handleRouteCompleteChange);
    };
  }, [userData]);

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
