import {useQueryClient, useMutation} from "@tanstack/react-query";
import toast from "react-hot-toast";
import {deleteBooking as deleteBookingApi} from "../../services/apiBookings.js";

// 📌 Remember how we learned that we can also add this Event Handlers :
// 1. onSuccess
// 2. onError
// not only on Mutation Hook, but only right into individual mutate function
// 💡 so again we do not need to specify these Handlers for all of the mutations, but
// we can also do it for individual mutations, which is what we cant to do now .
// so we want to have a different behavior in the mutation on the BookingDetail.jsx and only
// in that one the navigation will happen


export function useDeleteBooking() {
  // Access the React Query cache
  const queryClient = useQueryClient();

  // useMutation is for server actions that change data (create, update, delete)
  const {isLoading: isDeleting, mutate: deleteBooking} = useMutation({
    mutationFn: deleteBookingApi, // call delete API by booking id

    // If delete succeeds → show toast + refresh the bookings list
    onSuccess: () => {
      toast.success("Booking deleted");
      queryClient.invalidateQueries({queryKey: ["bookings"]}); // refetch cabins
    },

    // If delete fails → show error toast
    onError: (error) => toast.error(error.message),
  });

  // Expose loading state + delete function to components
  return {isDeleting, deleteBooking};
}
