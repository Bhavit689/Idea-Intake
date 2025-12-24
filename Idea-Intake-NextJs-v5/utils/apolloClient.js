// utils/apolloClient.js
import { ApolloClient, InMemoryCache } from '@apollo/client';

const client = new ApolloClient({
  uri: 'http://localhost:1337/graphql', // change if using deployed Strapi
  cache: new InMemoryCache(),
});

export default client;
