import {useUser} from "../features/authentication/useUser.js";
import Spinner from "./Spinner.jsx";
import styled from "styled-components";
import {useNavigate} from "react-router-dom";
import {useEffect} from "react";

const FullPage = styled.div`
  height: 100vh;
  background-color: var(--color-grey-50);
  display: flex;
  justify-content: center;
  align-items: center;
`


function ProtectedRoute({children}) {
  // 📌 We're only allowed to call this "navigate" here inside some other function like in a
  // callback or in a useEffect 📍 So NOT at the top level of the Component
  const navigate = useNavigate();

  // 1. Load the authenticated user
  // 📌 Once again we will create a new function in the apiAuth.js
  // ❓ Why we actually need a function to load the user
  // from Supabase again if just saw the user here in
  // the console right after logging in
  // 💡 The thing is that the user might want to access to
  // this page a bit later, so not only after they have logged in
  // 💡 So in a web Application, even if you're logged in
  // like a day ago, and if you then reload the page
  // you still want to be logged in, And not only
  // immediately after you do that login process and so then each tim that you reload the page, for example a day later
  // , then that user will need to be re-fetched from the
  // Supabase API and so then we can check if that user exists
  // and if they are still authenticated
  const {user, isLoading, isAuthenticated} = useUser();


  // 📌 based on isAuthenticated that is returning from the useUser.js we can take this
  // 3 OR 4 Decisions, So whether the user should be redirected to /login OR if the application should be rendered

  // 2. if there is NO authenticated user, redirect
  // to the /login page
  useEffect(() => {
    if (!isAuthenticated && !isLoading) navigate("/login");
  }, [isAuthenticated, isLoading, navigate]);

  // 3. while loading, show a spinner
  if (isLoading) return (
    <FullPage>
      <Spinner/>
    </FullPage>
  )

  // 4. if there IS a user, render the app

 if (isAuthenticated) return children;

}

export default ProtectedRoute