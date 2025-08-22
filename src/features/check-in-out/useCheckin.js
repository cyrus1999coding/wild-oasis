import {useMutation, useQueryClient} from "@tanstack/react-query";
import {updateBooking} from "../../services/apiBookings.js";
import toast from "react-hot-toast";
import {useNavigate} from "react-router-dom";

export function useCheckin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const {mutate: checkin, isLoading: isCheckingIn} = useMutation({
    mutationFn: ({bookingId, breakfast}) =>
      updateBooking(bookingId, {
        status: "checked-in",
        isPaid: true,
        ...breakfast,
      }),

    // 📌 : This onSuccess function here does actually receive
    // some data and that data, is exactly the data returned
    // from the updateBooking function which is our mutationFn here
    onSuccess: (data) => {
      toast.success(`Booking #${data.id} successfully checked in`);

      // 📌 Previously what we did here was to pass in the query key
      // 🚀 We can also do it in another way which is simply to say active: true
      // This will then invalidate all the queries that are currently active on the
      // page .
      // 💡 This is a bit easier because then we don't have to remember any query
      // keys .
      queryClient.invalidateQueries([{active: true}]);
      navigate("/")
    },

    onError: () => {
      toast.error("There was an error while checking in");
    }
  });

  return {checkin, isCheckingIn};
}
