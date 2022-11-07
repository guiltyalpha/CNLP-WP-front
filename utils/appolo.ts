import { ApolloClient, InMemoryCache, createHttpLink } from "@apollo/client";
import getConfig from "next/config";
const { publicRuntimeConfig } = getConfig();

const cache = new InMemoryCache({
  resultCaching: false,
});

const link = createHttpLink({
  uri: `${ publicRuntimeConfig.NEXT_PUBLIC_BLOG_HOST }/graphql`,
  // uri: "https://cnlp-blog-dev.mocstage.com/graphql",
});

export const client = new ApolloClient({
  connectToDevTools: true,
  link,
  cache,
});
