import { useQueryClient, useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {createEditCabin} from "../../services/apiCabins.js";

export function useCreateCabin() {
  const queryClient = useQueryClient();

// Mutation for creating a new cabin
  const {mutate: createCabin, isLoading: isCreating} = useMutation({
    mutationFn: createEditCabin,
    onSuccess: () => {
      toast.success("New cabin successfully created!");
      queryClient.invalidateQueries({queryKey: ["cabins"]});
      //  reset(); Clear the form after success
    },
    onError: (err) => toast.error(err.message),
  });

  return {isCreating,createCabin}
}
