import {useQueryClient, useMutation} from "@tanstack/react-query";
import {toast} from "react-hot-toast";
import {updateCurrentUser} from "../../services/apiAuth.js";

export function useUpdateUser() {
  const queryClient = useQueryClient();

  // Mutation for editing a cabin
  const {mutate: updateUser, isLoading: isUpdating} = useMutation({
    mutationFn: updateCurrentUser,
    onSuccess: ({user}) => {
      toast.success("User account successfully updated.");
      queryClient.invalidateQueries({queryKey: ["user"]});

      // 🧠 : We did the exact same thing earlier when we logged in where we then immediately placed the new user in our cache !
      // 📌 : Update the data manually in the cache using :
      queryClient.setQueryData("user", user);

      // reset(); 📌 do it same as useDeleteCabin
    },
    onError: (err) => toast.error(err.message),
  });

  return {updateUser, isUpdating}
}
