import { randomBytes } from "crypto";
import Document, { Html, Head, Main, NextScript } from "next/document";
import createEmotionServer from "@emotion/server/create-instance";
import { createEmotionCache, theme } from "@utils";

export default class MyDocument extends Document {
  render() {
    let csp = `
      connect-src 'self' https://jsonip.com/ ${
        process.env.NEXT_PUBLIC_BLOG_HOST
      } ${process.env.NEXT_PUBLIC_APP_API_HOST} ${
      process.env.NEXT_PUBLIC_APP_ANALYTICS_HOST
    } http://*.hotjar.com:* https://*.hotjar.com:* http://*.hotjar.io/ https://*.hotjar.io/ wss://*.hotjar.com/ https://translate.googleapis.com/ https://translate.google.com/;
      style-src 'self' https://fonts.googleapis.com https://translate.googleapis.com/ 'unsafe-inline';
      img-src 'self' data: 0.gravatar.com/ secure.gravatar.com/ encrypted-tbn0.gstatic.com/ ${
        process.env.NEXT_PUBLIC_BLOG_HOST
      } http://*.hotjar.com/ https://*.hotjar.com/ http://*.hotjar.io/ https://*.hotjar.io/ https://www.gstatic.com/ https://www.google.com/ https://translate.googleapis.com/ http://translate.google.com/;
      script-src 'self' ${
        process.env.NODE_ENV == "production" ? "" : "'unsafe-eval'"
      } https://www.google.com/recaptcha/ https://translate.googleapis.com/ https://translate.google.com/ https://translate-pa.googleapis.com/ 'nonce-${
      (this.props as any).nonce
    }' 'strict-dynamic' static.hotjar.com http://*.hotjar.com https://*.hotjar.com/ http://*.hotjar.io/ https://*.hotjar.io/;
      font-src 'self' fonts.gstatic.com http://*.hotjar.com/ https://*.hotjar.com/ http://*.hotjar.io/ https://*.hotjar.io/;
      frame-src https://www.google.com/recaptcha/ https://www.gstatic.com/recaptcha/ https://www.youtube.com/ https://vars.hotjar.com/ https://*.hotjar.com/ http://*.hotjar.io/ https://*.hotjar.io/;
    `;

    return (
      <Html lang="en">
        <Head nonce={(this.props as any).nonce}>
          <meta name="theme-color" content={theme.palette.primary.main} />
          <meta httpEquiv="Content-Security-Policy" content={csp} />

          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link
            rel="preconnect"
            href="https://fonts.gstatic.com"
            crossOrigin="true"
          />
          <link
            href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap"
            rel="stylesheet"
          />

          <meta name="emotion-insertion-point" content="" />
          <meta
            name="google-site-verification"
            content="g3KBtPRw-0l4tuCQQGF0VNRB7T09iR-SxYKl8VdDMFU"
          />
          {(this.props as any).emotionStyleTags}
        </Head>

        <body style={{ backgroundColor: "#101313" }} data-theme="dark">
          <Main />
          <NextScript nonce={(this.props as any).nonce} />
        </body>
      </Html>
    );
  }
}

MyDocument.getInitialProps = async (ctx) => {
  const originalRenderPage = ctx.renderPage;

  const cache = createEmotionCache();
  const { extractCriticalToChunks } = createEmotionServer(cache);

  ctx.renderPage = () =>
    originalRenderPage({
      enhanceApp: (App) =>
        function EnhanceApp(props) {
          return (
            // @ts-ignore
            <App emotionCache={cache} {...props} />
          );
        },
    });

  const initialProps = await Document.getInitialProps(ctx);

  const emotionStyles = extractCriticalToChunks(initialProps.html);
  const emotionStyleTags = emotionStyles.styles.map((style) => (
    <style
      data-emotion={`${style.key} ${style.ids.join(" ")}`}
      key={style.key}
      dangerouslySetInnerHTML={{ __html: style.css }}
    />
  ));

  const nonce = randomBytes(128).toString("base64");

  return {
    ...initialProps,
    emotionStyleTags,
    nonce,
  };
};
