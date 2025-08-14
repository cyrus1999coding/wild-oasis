import {BrowserRouter, Route, Routes} from "react-router-dom";
import Dashboard from "./pages/Dashboard.jsx"
import Bookings from "./pages/Bookings.jsx";
import Cabins from "./pages/Cabins.jsx";
import Users from "./pages/Users.jsx";
import Settings from "./pages/Settings.jsx";
import Account from "./pages/Account.jsx";
import Login from "./pages/Login.jsx";
import PageNotFound from "./pages/PageNotFound.jsx";
// 📌 : it's time to set up our Routes and in this application we will
// not use the data loading features of React router that we used in
// the previous project and so therefore we can go back to setting up our routes in the way that
// we did it the way that we did it in the word wise Application so basically in the Declarative
// way .


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/*📌 This is what we want to see as soon as we open up
        the app
        */}
        <Route index element={<Dashboard/>} />
        <Route path="dashboard" element={<Dashboard/>} />
        <Route path="bookings" element={<Bookings/>} />
        <Route path="cabins" element={<Cabins/>} />
        <Route path="users" element={<Users/>} />
        <Route path="settings" element={<Settings/>} />
        <Route path="account" element={<Account/>} />
        <Route path="login" element={<Login/>} />
        <Route path="*" element={<PageNotFound/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;