import {BrowserRouter, Navigate, Route, Routes} from "react-router-dom";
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

// 📌 In this application, we will set up routes in a declarative way.
// We’re not using React Router’s data loading features here, so this
// is like the approach in the Word Wise application.

function App() {
  return (
    <>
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
    </>
  );
}

export default App;
