import { useEffect } from "react";


import "lazysizes";
import "overlayscrollbars/css/OverlayScrollbars.css";
import "@splidejs/react-splide/css/core";
import "@styles/index.css";

import { CacheProvider, EmotionCache } from "@emotion/react";
import { ThemeProvider } from "@mui/material";
import { createTheme } from "@mui/material/styles";
import TagManager from "react-gtm-module";
import { install } from "ga-gtag";

// import { hotjar } from "react-hotjar";
// import * as Sentry from "@sentry/react";
// import { BrowserTracing } from "@sentry/tracing";

import { createEmotionCache } from "@utils";
import { ApiProvider, WagmiProvider, AppProvider, AnalyticsProvider } from "@context";
import { MyAppProps } from "@models";
import { App } from "@components";
// import { LoggerService } from "@services";

const themeObj = createTheme({
  typography: {
    fontFamily: "var(--font-family-1)",
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 768,
      md: 1024,
      lg: 1280,
      xl: 1440,
    },
  },
});

// import getConfig from "next/config";

const clientSideEmotionCache = createEmotionCache();

const MyApp = ({
  Component,
  emotionCache = clientSideEmotionCache,
  pageProps
}: MyAppProps) => {
  // const { serverRuntimeConfig, publicRuntimeConfig } = getConfig();
  // console.log("process.env: ", process.env);
  // console.log("serverRuntimeConfig: ", serverRuntimeConfig);
  // console.log("publicRuntimeConfig: ", publicRuntimeConfig);

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_ENVIRONMENT === "prod" || process.env.NEXT_PUBLIC_ENVIRONMENT === "stage") {
      if(process && process.env && process.env.NEXT_PUBLIC_GTM) {
        const gtmId = process.env.NEXT_PUBLIC_GTM || "";

        TagManager.initialize({ gtmId });
      }
    }

    if (process.env.NEXT_PUBLIC_ENVIRONMENT === "prod") {
      if(process && process.env && process.env.NEXT_PUBLIC_GTAG) {
        install(process.env.NEXT_PUBLIC_GTAG);
      }

      // if(process && process.env && process.env.REACT_APP_HJID) {
      //   const hjid = +process.env.REACT_APP_HJID;

      //   hotjar.initialize(hjid, hjid);
      //   LoggerService.log("GTM and Hotjar are initialised");
      // }

      // if(process && process.env && process.env.REACT_APP_SENTRY_DNS) {
      //   Sentry.init({
      //     dsn: process.env.REACT_APP_SENTRY_DNS,
      //     integrations: [new BrowserTracing()],
      //     environment: process.env.REACT_APP_ENVIRONMENT,
      //     tracesSampleRate: 1.0,
      //   });
      // }
    }
  }, []);

  return (
    <ApiProvider>
      <WagmiProvider>
        <AppProvider>
          <AnalyticsProvider>
            <CacheProvider value={ emotionCache }>
              <ThemeProvider theme={ themeObj }>
                <App>
                  <Component { ...pageProps } />
                </App>
              </ThemeProvider>
            </CacheProvider>
          </AnalyticsProvider>
        </AppProvider>
      </WagmiProvider>
    </ApiProvider>
  );
};

export default MyApp;
