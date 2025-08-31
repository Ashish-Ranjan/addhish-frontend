import React, { useEffect } from 'react';
import { HelmetProvider } from '@dr.pogodin/react-helmet';
import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';
import { ApolloProvider } from '@apollo/client/react';
import { setContext } from '@apollo/client/link/context';
import { Provider } from 'react-redux';
import { Homepage } from './components/homepage/Homepage';
import ErrorBoundary from './components/common/ErrorBoundary';
import { store, useAppDispatch } from './store';
import { initializeAuth } from './store/slices/userSlice';
import { initializeAnalytics } from './store/slices/analyticsSlice';
import './styles/design-tokens.css';
import './App.css';

// Apollo Client configuration
const httpLink = createHttpLink({
  uri: process.env.REACT_APP_GRAPHQL_URI || 'http://localhost:4000/graphql',
});

const authLink = setContext((_, { headers }) => {
  // Get the authentication token from local storage if it exists
  const token = localStorage.getItem('token');
  
  // Return the headers to the context so httpLink can read them
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : "",
    }
  }
});

const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache({
    typePolicies: {
      Product: {
        keyFields: ['id'],
      },
      Category: {
        keyFields: ['id'],
      },
      User: {
        keyFields: ['id'],
      }
    }
  }),
  defaultOptions: {
    watchQuery: {
      errorPolicy: 'all'
    },
    query: {
      errorPolicy: 'all'
    }
  }
});

// App Content Component (needs to be inside Redux Provider)
const AppContent: React.FC = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Initialize authentication
    dispatch(initializeAuth());
    
    // Initialize analytics
    dispatch(initializeAnalytics());
    
    // Set up error boundary for Redux
    window.addEventListener('error', (event) => {
      console.error('Global error:', event.error);
    });

    window.addEventListener('unhandledrejection', (event) => {
      console.error('Unhandled promise rejection:', event.reason);
    });
  }, [dispatch]);

  return (
    <div className="App">
      <Homepage />
    </div>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <ApolloProvider client={client}>
          <HelmetProvider>
            <AppContent />
          </HelmetProvider>
        </ApolloProvider>
      </Provider>
    </ErrorBoundary>
  );
}

export default App;