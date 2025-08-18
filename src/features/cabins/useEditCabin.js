import {useQueryClient,useMutation} from "@tanstack/react-query";
import {createEditCabin} from "../../services/apiCabins.js";
import {toast} from "react-hot-toast";

export function useEditCabin() {
  const queryClient = useQueryClient();

  // Mutation for editing a cabin
  const { mutate: editCabin, isLoading: isEditing } = useMutation({
    mutationFn: ({ newCabinData, id }) => createEditCabin(newCabinData, id),
    onSuccess: () => {
      toast.success("Cabin successfully edited!");
      queryClient.invalidateQueries({ queryKey: ["cabins"] });

      // reset(); 📌 do it same as useDeleteCabin
    },
    onError: (err) => toast.error(err.message),
  });

  return {editCabin, isEditing }
}
