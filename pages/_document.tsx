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
      connect-src 'self' https://jsonip.com/ ${ process.env.NEXT_PUBLIC_BLOG_HOST };
      img-src 'self' data: http://0.gravatar.com/ https://secure.gravatar.com/ ${ process.env.NEXT_PUBLIC_BLOG_HOST };
      manifest-src 'self';
      script-src 'unsafe-eval' 'self' ${cspHashOf(NextScript.getInlineScriptSource(this.props))};
      font-src 'self' data: fonts.gstatic.com;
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
