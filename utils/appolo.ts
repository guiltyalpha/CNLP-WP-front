import { ApolloClient, InMemoryCache } from "@apollo/client";

export const client = new ApolloClient({
  uri: "https://cnlp-blog-dev.mocstage.com/graphql",
  cache: new InMemoryCache()
});
