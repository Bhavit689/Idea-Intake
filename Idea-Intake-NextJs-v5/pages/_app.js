import '@/styles/tailwind.css';
import '@/styles/index.css';
import ScrollToTop from '@/components/ScrollToTop';
import ErrorBoundary from '@/components/ErrorBoundary';
import { ApolloProvider } from '@apollo/client';
import client from '@/utils/apolloClient';

function MyApp({ Component, pageProps }) {
  return (
    <ApolloProvider client={client}>
      <ErrorBoundary>
        <ScrollToTop />
        <Component {...pageProps} />
      </ErrorBoundary>
    </ApolloProvider>
  );
}

export default MyApp;
