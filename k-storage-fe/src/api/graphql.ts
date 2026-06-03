import { ApolloClient, HttpLink, InMemoryCache, gql } from "@apollo/client";

export const client = new ApolloClient({
  link: new HttpLink({ uri: "http://localhost:8080/v1/graphql" }),
  cache: new InMemoryCache(),
});
export client


