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


// 📌 The idea behind integrating React Query into our Application is very similar to what we
// did earlier the Context API or with Redux so )
// 1. we create a place where the data basically lives
// 2. we Provide that to the Application and in a case of React Query, we set up the cache and
// the Query Client using new Query Client 👇

// 📌 in  QueryClient(),we can pass a couple of options
// 📌 with this we created our Query client which basically sets up the cache behind the scenes
// and so now it's time to Provide this to the Application and we want to Provide our Query Data
// to the Entire Application tree
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // 📌 : Stale time is basically the amount of time that data in the cache will stay fresh
      // so that it stay valid until it is Re-Fetched again
      // staleTime: 60 * 1000,
      staleTime: 0,
    }
  }
})


// 📌 In this application, we will set up routes in a declarative way.
// We’re not using React Router’s data loading features here, so this
// is like the approach in the Word Wise application.

function App() {
  return (
    // 📌 : just like we did with Redux and context API before
    // 💡 so the similar Idea of having the data in one place and then Providing it to the whole
    // Component tree
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools initialIsOpen={false}/>
      <GlobalStyles/>
      <BrowserRouter>
        <Routes>
          {/*📌 Remember that the way we set up a Layout Route is by
           placing all the routes that should be rendered inside the
           Layout as child Routes of the Layout Route
           */}

          {/*📌 Remember that this <AppLayout /> is called layout route because it doesn't
            have the path Prop
            */}
          <Route element={<AppLayout/>}>
            {/* 📌 Redirect to dashboard as soon as the app opens */}
            {/* replace ensures the URL is replaced in the history stack
                so if we open http://localhost:5173/ it will Automatically
                redirect us to http://localhost:5173/dashboard
             */}
            <Route index element={<Navigate replace to="dashboard"/>}/>

            <Route path="dashboard" element={<Dashboard/>}/>
            <Route path="bookings" element={<Bookings/>}/>
            <Route path="cabins" element={<Cabins/>}/>
            <Route path="users" element={<Users/>}/>
            <Route path="settings" element={<Settings/>}/>
            <Route path="account" element={<Account/>}/>
          </Route>

          {/*📌 the <Login/> page will be a completely different page and will not be inside the
          layout at the same here for <PageNotFound/>
          */}
          <Route path="login" element={<Login/>}/>
          <Route path="*" element={<PageNotFound/>}/>
        </Routes>
      </BrowserRouter>
      {/* 📌 we will actually need to set that up right here again in our application
         so similar to these global style and these <GlobalStyles/> and this
         <ReactQueryDevtools> we need to add yet another self-closing component here in this case,
         one that is responsible for Providing some options to our toaster
         so this component is called a <Toaster/> because it will produce toasts,
         and again, toasts are the name that we give to these notifications that we see 👇
       */}
      <Toaster
        position="top-center"
        gutter={12}
        containerStyle={{margin: "8px"}}
        toastOptions={{
          success: {
            duration: 3000,
          },
          error: {
            duration: 5000,
          },
          style:{
            fontStyle: "16px",
            maxWidth:"500px",
            padding:"16px 24px",
            backgroundColor:"var(--color-gray-0)",
            color:"var(--color-gray-700)",
          }
        }}
      />
    </QueryClientProvider>
  );
}

export default App;
