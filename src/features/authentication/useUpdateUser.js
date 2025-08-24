import { useQueryClient, useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { updateCurrentUser } from "../../services/apiAuth.js";

export function useUpdateUser() {
  const queryClient = useQueryClient();

  const { mutate: updateUser, isLoading: isUpdating } = useMutation({
    mutationFn: updateCurrentUser,
    onSuccess: () => {
      toast.success("User account successfully updated.");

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
