import { useQueryClient, useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteCabin as deleteCabinApi } from "../../services/apiCabins.js";

export function useDeleteCabin() {
  // Access the React Query cache
  const queryClient = useQueryClient();

  // useMutation is for server actions that change data (create, update, delete)
  const { isLoading: isDeleting, mutate: deleteCabin } = useMutation({
    mutationFn: deleteCabinApi, // call delete API by cabin id

    // If delete succeeds → show toast + refresh the cabins list
    onSuccess: () => {
      toast.success("Cabin deleted");
      queryClient.invalidateQueries({ queryKey: ["cabins"] }); // refetch cabins
    },

    // If delete fails → show error toast
    onError: (error) => toast.error(error.message),
  });

  // Expose loading state + delete function to components
  return { isDeleting, deleteCabin };
}
