import React from 'react';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import ErrorBoundary from './components/ErrorBoundary';
import { AuthProvider } from './context/AuthContext';
import { XmlConfigProvider } from './context/XmlConfigContext';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <ErrorBoundary name="CMS Application">
      <Provider store={store}>
        <AuthProvider>
          <XmlConfigProvider>
            <AppRoutes />
          </XmlConfigProvider>
        </AuthProvider>
      </Provider>
    </ErrorBoundary>
  );
}
