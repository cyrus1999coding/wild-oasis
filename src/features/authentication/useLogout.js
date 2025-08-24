import {useMutation, useQueryClient} from "@tanstack/react-query";
import {logout as logoutApi} from "../../services/apiAuth.js";
import {useNavigate} from "react-router-dom";

export function useLogout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {mutate: logout, isLoading} = useMutation({
    mutationFn: logoutApi,
    onSuccess: () => {
      // 📌 Remove the current user from the React Query cache
      // 📌 Just logging out will :
      // ✅ Remove the user from localStorage and also from
      // the server.
      // ❌ They will still remain inside the cache and so 👇
      // 💡 We can actually remove all Queries :
      // Not just the user, but really all Queries that have been accumulated in that cache
      // and for that once again, We need the queryClient 👇 and in there we can specify which one
      // But in here we simply remove all of them
      queryClient.removeQueries()
      navigate("/login", {replace: true});
    }
  });

  return {logout, isLoading};
}
