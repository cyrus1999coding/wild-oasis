import supabase, {supabaseUrl} from "./supabase.js";

export async function signup({fullName, email, password}) {
  const {data, error} = await supabase.auth.signUp({
    email,
    password,

    // 📌 Optional part is just so we can add some optional data into the newly created
    // user
    options: {
      data: {
        //📌 In here we can pass in any kind of information that we want about this user
        fullName,
        avatar: "",
      }
    }
  });

  if (error) throw new Error(error.message)

  return data
}

export async function login({email, password}) {
  const {data, error} = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) throw new Error(error.message)

  return data
}

export async function getCurrentUser() {

  const {data: session} = await supabase.auth.getSession();

  if (!session.session) return null;

  const {data, error} = await supabase.auth.getUser();

  if (error) throw new Error(error.message);
  return data?.user;
}

export async function logout() {
  const {error} = await supabase.auth.signOut();
  if (error) throw new Error(error.message);
}

export async function updateCurrentUser({password, fullName, avatar}) {
  // 1. Update password OR fullName
  // 📌 : We have same function for both of UpdateUserForm.jsx and UpdatePasswordForm.jsx
  // 📍 : So we can't update the fullName and password at the same time .
  // 📌 this "updateUser" automatically know which user is currently logged in and then
  // we can update that user
  let updateData;
  if (password) updateData = {password};
  if (fullName) updateData = {data: {fullName}};

  const {data, error} = await supabase.auth.updateUser(updateData)
  if (error) throw new Error(error.message);
  if (!avatar) return data;

  // 2. Upload the avatar image
  const fileName = `avatar-${data.user.id}-${Math.random()}`
  const {error: storageError} = await supabase.storage.from("avatars").upload(fileName, avatar)

  if (error) throw new Error(storageError.message);
  // 3. Use avatar to update the user again with the avatar
  // 👇 We forgot to await, And  therefore, then here this "updatedUser" that was returned was always
  // just undefined; 💡 : Because would return this value before this function here had even run .
  const {data: updatedUser, error: error2} = await supabase.auth.updateUser({
    data: {
      avatar: `${supabaseUrl}/storage/v1/object/public/avatars/${fileName}`
    }
  });
  if (error2) throw new Error(error2.message);
  return updatedUser;
}