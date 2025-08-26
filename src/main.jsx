import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import {ErrorBoundary} from "react-error-boundary";
import ErrorFallback from "./ui/ErrorFallback.jsx";

// 📌 Just know that these error boundaries really only catch errors while React is rendering
// so bugs that occur in some event handlers or in an effect or in some A-synchronous code
// will not be caught by "error-boundary" but fot those we many times have some other mechanism
// like for example, those errors that are usually returned from use Query

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 📌 ErrorFallback : could have any name that we wanted */}
    {/* 📌 ErrorBoundary : Must be this one, we can't change it */}

    <ErrorBoundary
      FallbackComponent={<ErrorFallback/>}
      onReset={() => window.location.replace("/")}
    >
      <App/>
    </ErrorBoundary>
  </React.StrictMode>,
)
