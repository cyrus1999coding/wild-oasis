// 📌 This will basically gets the current user and store
// it into cache and so then it will have to be redownloaded
// reach that is necessary
import {useQuery} from "@tanstack/react-query";
import {getCurrentUser} from "../../services/apiAuth.js";

export function useUser() {

  // 📌 here again we use useQuery which is on the big reasons why
  // we choose to manage the state always with React Query
  const {isLoading, data: user} = useQuery({
    queryKey: ["user"],
    queryFn: getCurrentUser,
  })

  // isAuthenticated coming from role form the user data
  return {isLoading, user, isAuthenticated: user?.role === "authenticated"}
}