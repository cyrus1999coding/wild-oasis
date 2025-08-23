import supabase from "./supabase.js";

export async function login({email, password}) {
  const {data, error} = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) throw new Error(error.message)

  return data
}

export async function getCurrentUser() {
  // 1. we need to check whether there is an active session 👇
  // 📌 this "getSession()" will get that data from localStorage that we saw earlier
  // on the Application that when we logged in
  const {data: session} = await supabase.auth.getSession()

  // 👇 There is no current user
  if (!session.session) return null;

  // 📌 if there is a user we can get that user again from Supabase again
  // ❌ We might think that we could just get the user here from the session and while that
  // is true
  // ✅ it's a bit more secure to just redownload everything from Supabase
  const {data, error} = await supabase.auth.getUser();
  console.log(data);


  if (error) throw new Error(error.message);

  // 📌 Here we're actually interested only in returning the user itself
  // 🧠 Remember earlier we saw an Object which had :
  // 1. session
  // 2. user
  return data?.user;
}