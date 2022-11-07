import { ApolloClient, InMemoryCache, createHttpLink } from "@apollo/client";

const cache = new InMemoryCache({
  resultCaching: false,
});

const link = createHttpLink({
  // uri: `${ process.env.NEXT_PUBLIC_BLOG_HOST }/graphql`,
  uri: "https://cnlp-blog-dev.mocstage.com/graphql",
});

export const client = new ApolloClient({
  connectToDevTools: true,
  link,
  cache,
});
