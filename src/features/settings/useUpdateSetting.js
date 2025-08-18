import {useQueryClient,useMutation} from "@tanstack/react-query";
import {toast} from "react-hot-toast";
import {updateSetting as updateSettingApi } from "../../services/apiSettings.js";

export function useUpdateSetting() {
  const queryClient = useQueryClient();

  // Mutation for editing a cabin
  const { mutate: updateSetting, isLoading: isUpdating } = useMutation({
    mutationFn: updateSettingApi,
    onSuccess: () => {
      toast.success("setting successfully edited!");
      queryClient.invalidateQueries({ queryKey: ["settings"] });

      // reset(); 📌 do it same as useDeleteCabin
    },
    onError: (err) => toast.error(err.message),
  });

  return {isUpdating, updateSetting }
}
