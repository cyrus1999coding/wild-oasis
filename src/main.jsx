import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { ErrorBoundary } from "react-error-boundary";
import ErrorFallback from "./ui/ErrorFallback.jsx";

// 📌 Error boundaries catch errors during rendering, in lifecycle methods, and in constructors
// They do NOT catch errors in event handlers, async code, or effects.
// For those, you need other mechanisms (like error handling in useQuery or try/catch)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Wrap App in an error boundary to catch rendering errors and show a fallback UI */}
    <ErrorBoundary
      FallbackComponent={ErrorFallback} // Component to render when an error occurs
      onReset={() => window.location.replace("/")} // Reset logic
    >
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
