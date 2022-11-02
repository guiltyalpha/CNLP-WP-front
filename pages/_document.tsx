import crypto from "crypto";
import Document, { Html, Head, Main, NextScript } from "next/document";
import createEmotionServer from "@emotion/server/create-instance";
import { createEmotionCache, theme } from "@utils";

const cspHashOf = (text: any) => {
  const hash = crypto.createHash("sha256");
  hash.update(text);

  return `'sha256-${hash.digest("base64")}'`;
};

export default class MyDocument extends Document {
  render() {
    let csp = `
      connect-src 'self' ${ process.env.NEXT_PUBLIC_ENDPOINT_HOST } ws://localhost:3000/ws sentry.io *.sentry.io/ *.google-analytics.com/ *.analytics.google.com/ *.googletagmanager.com/ http://*.hotjar.com:* https://*.hotjar.com:* http://*.hotjar.io/ https://*.hotjar.io/ wss://*.hotjar.com wss://*.bridge.walletconnect.org/ https://registry.walletconnect.com/ https://mainnet.infura.io/v3/ https://rinkeby.infura.io/v3/ wss://rinkeby.infura.io/ws/v3/ https://data-seed-prebsc-1-s3.binance.org:8545/ https://onesignal.com/ https://jsonip.com/ ${ process.env.NEXT_PUBLIC_ANALYTICS_HOST } http://cnlp-blog-dev.mocstage.com/;
      default-src 'self';
      img-src 'self' data: ${ process.env.NEXT_PUBLIC_S3_BUCKET } *.google-analytics.com/ *.googletagmanager.com/ http://*.hotjar.com/ https://*.hotjar.com/ http://*.hotjar.io/ https://*.hotjar.io/ https://registry.walletconnect.com/ https://img.onesignal.com/ http://0.gravatar.com/;
      manifest-src 'self';
      script-src 'unsafe-eval' 'self' https://www.google.com/recaptcha/ https://www.gstatic.com/recaptcha/ static.hotjar.com/ https://*.sentry.io/ https://js.sentry-cdn.com/ https://browser.sentry-cdn.com/ *.googletagmanager.com/ sha256-N9Tk9H/1+MCwArlgQuO0ZLedoK8VRze7XUaqN816lK4= http://*.hotjar.com https://*.hotjar.com/ http://*.hotjar.io/ https://*.hotjar.io/ https://cdn.onesignal.com/ https://onesignal.com/ ${cspHashOf(NextScript.getInlineScriptSource(this.props))};
      style-src 'self' 'unsafe-inline' fonts.googleapis.com/ https://onesignal.com/sdks/OneSignalSDKStyles.css;
      font-src 'self' data: fonts.gstatic.com http://*.hotjar.com/ https://*.hotjar.com/ http://*.hotjar.io/ https://*.hotjar.io/;
      frame-src https://www.google.com/recaptcha/ https://www.gstatic.com/recaptcha/ https://*.hotjar.com/ http://*.hotjar.io/ https://*.hotjar.io/;
    `;

    return (
      <Html lang="en">
        <Head>
          <meta httpEquiv="Content-Security-Policy" content={ csp } />
          <meta name="theme-color" content={ theme.palette.primary.main } />

          <link rel="preconnect" href="https://fonts.googleapis.com"/>
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true"/>
          <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet"/>

          <meta name="emotion-insertion-point" content="" />
          { (this.props as any).emotionStyleTags }
        </Head>

        <body style={ { backgroundColor: "#101313" } } data-theme="dark">
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
};

MyDocument.getInitialProps = async (ctx) => {
  const originalRenderPage = ctx.renderPage;

  const cache = createEmotionCache();
  const { extractCriticalToChunks } = createEmotionServer(cache);

  ctx.renderPage = () => (
    originalRenderPage({
      enhanceApp: (App) =>
        function EnhanceApp(props) {
          return (
            // @ts-ignore
            <App emotionCache={ cache } { ...props } />
          );
        },
    })
  );

  const initialProps = await Document.getInitialProps(ctx);

  const emotionStyles = extractCriticalToChunks(initialProps.html);
  const emotionStyleTags = emotionStyles.styles.map((style) => (
    <style
      data-emotion={`${style.key} ${style.ids.join(" ")}`}
      key={ style.key }
      dangerouslySetInnerHTML={{ __html: style.css }}
    />
  ));

  return {
    ...initialProps,
    emotionStyleTags,
  };
};
