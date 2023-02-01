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

import { hotjar } from "react-hotjar";

import { createEmotionCache, theme, client } from "@utils";
import { AppProvider, AnalyticsProvider } from "@context";
import { MyAppProps } from "@models";
import { App } from "@components";

import { LoggerService } from "@services";
const clientSideEmotionCache = createEmotionCache();

const MyApp = ({
  Component,
  emotionCache = clientSideEmotionCache,
  pageProps,
}: MyAppProps) => {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_ENVIRONMENT === "production") {
      if (process && process.env && process.env.NEXT_PUBLIC_HJID) {
        const hjid = +process.env.NEXT_PUBLIC_HJID;

        hotjar.initialize(hjid, hjid);
        LoggerService.log("GTM and Hotjar are initialised");
      }
    }
  }, []);

  useEffect(() => {
    NProgress.configure({ showSpinner: false });
    Router.events.on("routeChangeStart", () => NProgress.start());
    Router.events.on("routeChangeComplete", () => NProgress.done());
    Router.events.on("routeChangeError", () => NProgress.done());

    return () => {
      Router.events.off("routeChangeStart", () => NProgress.start());
      Router.events.off("routeChangeComplete", () => NProgress.done());
      Router.events.off("routeChangeError", () => NProgress.done());
    };
  }, []);

  return (
    <ApolloProvider client={client}>
      <CacheProvider value={emotionCache}>
        <Head>
          <meta name="viewport" content="initial-scale=1, width=device-width" />
        </Head>

        <AppProvider>
          <AnalyticsProvider>
            <ThemeProvider theme={theme}>
              <CssBaseline />

              <App>
                <Component {...pageProps} />
              </App>
            </ThemeProvider>
          </AnalyticsProvider>
        </AppProvider>
      </CacheProvider>
    </ApolloProvider>
  );
};

export default MyApp;
