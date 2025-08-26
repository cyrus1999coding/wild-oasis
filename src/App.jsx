import {BrowserRouter, Navigate, Route, Routes} from "react-router-dom";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {ReactQueryDevtools} from "@tanstack/react-query-devtools";

import Dashboard from "./pages/Dashboard.jsx";
import Bookings from "./pages/Bookings.jsx";
import Cabins from "./pages/Cabins.jsx";
import Users from "./pages/Users.jsx";
import Settings from "./pages/Settings.jsx";
import Account from "./pages/Account.jsx";
import Login from "./pages/Login.jsx";
import PageNotFound from "./pages/PageNotFound.jsx";
import GlobalStyles from "./styles/GlobalStyles.js";
import AppLayout from "./ui/AppLayout.jsx";
import {Toaster} from "react-hot-toast";
import Booking from "./pages/Booking.jsx";
import Checkin from "./pages/Checkin.jsx";
import ProtectedRoute from "./ui/ProtectedRoute.jsx";
import {DarkModeProvider} from "./context/DarkModeContext.jsx";

// 📌 Now let's implement authorization so that only
// logged in users can actually access our application
// 💡 The way we're going to implement this in practice is by
// basically wrapping the entire application here into a
// protected route component
// 🚀 We actually did something like this before in the WordWise
// project, but here of course, we are doing it in a bit more
// real word way


// Set up React Query client with default options
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0, // data stays fresh for 0ms (always refetch)
    },
  },
});

// 📌 We basically wrap our entire application into that error boundary
// 📍 This component is not really part of our application tree itself
// 💡 : so we actually place it right it the main.jsx

function App() {
  return (
    <DarkModeProvider>
      <QueryClientProvider client={queryClient}>
        <ReactQueryDevtools initialIsOpen={false}/>
        <GlobalStyles/>

        <BrowserRouter>
          <Routes>

            {/*
          🧠: Remember that all this components, So all of this pages are rendered inside this are rendered inside this <AppLayout /> component so
          💡 What we're gonna do now is to wrap this AppLayout itself into that Protected Route Element
          💡 That will mean that all of these different
          routes can only be accessed if the Protected Layout
          Component determines that there is a currently
          logged in user

          📌 now all these routes here will all be the children
          not only of the Applayout, but also of ProtectedRoute
          so in that Component we will then only return the children if the user is actually authenticated
           */}

            {/* Layout route: pages inside AppLayout */}
            <Route element={
              <ProtectedRoute>
                <AppLayout/>
              </ProtectedRoute>
            }>


              <Route index element={<Navigate replace to="dashboard"/>}/>
              <Route path="dashboard" element={<Dashboard/>}/>
              <Route path="bookings" element={<Bookings/>}/>
              <Route path="bookings/:bookingId" element={<Booking/>}/>
              <Route path="checkin/:bookingId" element={<Checkin/>}/>
              <Route path="cabins" element={<Cabins/>}/>
              <Route path="users" element={<Users/>}/>
              <Route path="settings" element={<Settings/>}/>
              <Route path="account" element={<Account/>}/>
            </Route>

            {/* Standalone pages */}
            <Route path="login" element={<Login/>}/>
            <Route path="*" element={<PageNotFound/>}/>
          </Routes>
        </BrowserRouter>

        {/* Toast notifications */}
        <Toaster
          position="top-center"
          gutter={12}
          containerStyle={{margin: "8px"}}
          toastOptions={{
            success: {duration: 3000},
            error: {duration: 5000},
            style: {
              fontStyle: "16px",
              maxWidth: "500px",
              padding: "16px 24px",
              backgroundColor: "var(--color-gray-0)",
              color: "var(--color-gray-700)",
            },
          }}
        />
      </QueryClientProvider>
    </DarkModeProvider>
  );
}

export default App;
