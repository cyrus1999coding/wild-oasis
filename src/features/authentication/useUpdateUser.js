import {useQueryClient, useMutation} from "@tanstack/react-query";
import {toast} from "react-hot-toast";
import {updateCurrentUser} from "../../services/apiAuth.js";

export function useUpdateUser() {
  const queryClient = useQueryClient();

  // Mutation for editing a cabin
  const {mutate: updateUser, isLoading: isUpdating} = useMutation({
    mutationFn: updateCurrentUser,
    onSuccess: () => {
      toast.success("User account successfully updated.");
      queryClient.invalidateQueries({queryKey: ["user"]});

      // reset(); 📌 do it same as useDeleteCabin
    },
    onError: (err) => toast.error(err.message),
  });

  return {updateUser, isUpdating}
}
