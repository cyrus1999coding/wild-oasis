import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBooking } from "../../services/apiBookings.js";
import toast from "react-hot-toast";


export function useCheckout() {
  const queryClient = useQueryClient();


  // ✅ Mutation for checking out a booking
  const { mutate: checkout, isLoading: isCheckingOut } = useMutation({
    // Mutation function → calls API to update booking
    mutationFn: ({ bookingId }) =>
      updateBooking(bookingId, {
        status: "checked-out",
      }),

    // Runs on success → notify, refresh queries, redirect
    onSuccess: (data) => {
      toast.success(`Booking #${data.id} successfully checked out`);
      queryClient.invalidateQueries({ active: true }); // refresh all active queries

    },

    // Runs on error → show error message
    onError: () => {
      toast.error("There was an error while checking out");
    },
  });

  return { checkout, isCheckingOut };
}
