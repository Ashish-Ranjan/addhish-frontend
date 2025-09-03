import React, { useEffect } from 'react';
import { HelmetProvider } from '@dr.pogodin/react-helmet';
import { ApolloProvider } from '@apollo/client/react';
import { Provider } from 'react-redux';

// Components
import MinimalRouterForTesting from './components/routing/MinimalRouterForTesting';

// Services & Store
import { apolloClient } from './services/apollo';
import { store, useAppDispatch } from './store';
import { initializeAuth } from './store/slices/userSlice';
import { initializeAnalytics } from './store/slices/analyticsSlice';

// Styles
import './styles/design-tokens.css';
import './App.css';

// App Content Component (needs to be inside Redux Provider)
const AppContent: React.FC = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Initialize authentication
    dispatch(initializeAuth());
    
    // Initialize analytics
    dispatch(initializeAnalytics());
    
    // Set up global error handlers
    const handleError = (event: ErrorEvent) => {
      console.error('Global error:', event.error);
      // You can dispatch to error tracking service here
    };

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      console.error('Unhandled promise rejection:', event.reason);
      // You can dispatch to error tracking service here
    };

    window.addEventListener('error', handleError);
    window.addEventListener('unhandledrejection', handleUnhandledRejection);

    return () => {
      window.removeEventListener('error', handleError);
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
    };
  }, [dispatch]);

  return <MinimalRouterForTesting />;
};

function App() {
  return (
    <Provider store={store}>
      <ApolloProvider client={apolloClient}>
        <HelmetProvider>
          <AppContent />
        </HelmetProvider>
      </ApolloProvider>
    </Provider>
  );
}

export default App;