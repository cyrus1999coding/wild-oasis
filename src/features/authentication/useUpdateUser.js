import { useQueryClient, useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { updateCurrentUser } from "../../services/apiAuth.js";

export function useUpdateUser() {
  const queryClient = useQueryClient();

  const { mutate: updateUser, isLoading: isUpdating } = useMutation({
    mutationFn: updateCurrentUser,
    onSuccess: () => {
      toast.success("User account successfully updated.");

      // 🧠 : Remember how in here, We actually wanted to directly set the new updated user
      // into the React Query cache ( " queryClient.setQueryData(["user"], user); "  )
      // instead of invalidating like ( " queryClient.invalidateQueries({ queryKey: ["user"] }); " )
      // because with that we would have the image immediately appear up in the header there is 1
      // problem right here
      // 1️⃣ : in the apiAuth.js

      // Invalidate to refetch the latest user data
      queryClient.invalidateQueries({ queryKey: ["user"] });

      // 🧠 We previously updated the cache manually when logging in
      // 📌 This approach caused issues, so it's disabled for now
      // queryClient.setQueryData(["user"], user);

      // reset(); // 📌 Similar approach as in useDeleteCabin
    },
    onError: (err) => toast.error(err.message),
  });

  return { updateUser, isUpdating };
}
