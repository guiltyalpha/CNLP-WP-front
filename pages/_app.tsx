import { useEffect } from "react";
import NProgress from "nprogress";
import { ApolloProvider } from "@apollo/client";

import Head from "next/head";
import Router from "next/router";

import "nprogress/nprogress.css";

import "lazysizes";
import "overlayscrollbars/css/OverlayScrollbars.css";
import "@splidejs/react-splide/css/core";
import "@styles/index.css";

import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { CacheProvider } from "@emotion/react";

// import TagManager from "react-gtm-module";
// import { install } from "ga-gtag";

// import { hotjar } from "react-hotjar";
// import * as Sentry from "@sentry/react";
// import { BrowserTracing } from "@sentry/tracing";

import { createEmotionCache, theme, client } from "@utils";
import {
  ApiProvider,
  // WagmiProvider,
  AppProvider,
  // AnalyticsProvider
} from "@context";
import { MyAppProps } from "@models";
import { App } from "@components";

// import { LoggerService } from "@services";
const clientSideEmotionCache = createEmotionCache();

const MyApp = ({
  Component,
  emotionCache = clientSideEmotionCache,
  pageProps
}: MyAppProps) => {
  // console.group("ENV: ");
  // console.log("17:20");
  // console.log("NEXT_PUBLIC_BLOG_HOST: ", process.env.NEXT_PUBLIC_BLOG_HOST);
  // console.log("NEXT_PUBLIC_BLOG_DOMEN: ", process.env.NEXT_PUBLIC_BLOG_DOMEN);
  // console.log("NEXT_PUBLIC_S3_BUCKET: ", process.env.NEXT_PUBLIC_S3_BUCKET);
  // console.groupEnd();

  // useEffect(() => {
  //   if (process.env.NEXT_PUBLIC_ENVIRONMENT === "prod" || process.env.NEXT_PUBLIC_ENVIRONMENT === "stage") {
  //     if(process && process.env && process.env.NEXT_PUBLIC_GTM) {
  //       const gtmId = process.env.NEXT_PUBLIC_GTM || "";

  //       TagManager.initialize({ gtmId });
  //     }
  //   }

  //   if (process.env.NEXT_PUBLIC_ENVIRONMENT === "prod") {
  //     if(process && process.env && process.env.NEXT_PUBLIC_GTAG) {
  //       install(process.env.NEXT_PUBLIC_GTAG);
  //     }

  //     // if(process && process.env && process.env.REACT_APP_HJID) {
  //     //   const hjid = +process.env.REACT_APP_HJID;

  //     //   hotjar.initialize(hjid, hjid);
  //     //   LoggerService.log("GTM and Hotjar are initialised");
  //     // }

  //     // if(process && process.env && process.env.REACT_APP_SENTRY_DNS) {
  //     //   Sentry.init({
  //     //     dsn: process.env.REACT_APP_SENTRY_DNS,
  //     //     integrations: [new BrowserTracing()],
  //     //     environment: process.env.REACT_APP_ENVIRONMENT,
  //     //     tracesSampleRate: 1.0,
  //     //   });
  //     // }
  //   }
  // }, []);

  useEffect(() => {
    NProgress.configure( { showSpinner: false } );
    Router.events.on( "routeChangeStart", () => NProgress.start() );
    Router.events.on( "routeChangeComplete", () => NProgress.done() );
    Router.events.on( "routeChangeError", () => NProgress.done() );

    return () => {
      Router.events.off( "routeChangeStart", () => NProgress.start() );
      Router.events.off( "routeChangeComplete", () => NProgress.done() );
      Router.events.off( "routeChangeError", () => NProgress.done() );
    };
  }, []);

  return (
    <ApolloProvider client={ client }>
      <CacheProvider value={ emotionCache }>
        <Head>
          <meta name="viewport" content="initial-scale=1, width=device-width" />
        </Head>

        <ApiProvider>
          {/* <WagmiProvider> */}
          <AppProvider>
            {/* <AnalyticsProvider> */}
            <ThemeProvider theme={ theme }>
              <CssBaseline />

              <App>
                <Component { ...pageProps } />
              </App>
            </ThemeProvider>
            {/* </AnalyticsProvider> */}
          </AppProvider>
          {/* </WagmiProvider> */}
        </ApiProvider>
      </CacheProvider>
    </ApolloProvider>
  );
};

export default MyApp;
