import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBooking } from "../../services/apiBookings.js";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export function useCheckin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  // ✅ Mutation for checking in a booking
  const { mutate: checkin, isLoading: isCheckingIn } = useMutation({
    // Mutation function → calls API to update booking
    mutationFn: ({ bookingId, breakfast }) =>
      updateBooking(bookingId, {
        status: "checked-in",
        isPaid: true,
        ...breakfast, // spread breakfast details if provided
      }),

    // Runs on success → notify, refresh queries, redirect
    onSuccess: (data) => {
      toast.success(`Booking #${data.id} successfully checked in`);
      queryClient.invalidateQueries({ active: true }); // refresh all active queries
      navigate("/"); // go back to homepage
    },

    // Runs on error → show error message
    onError: () => {
      toast.error("There was an error while checking in");
    },
  });

  return { checkin, isCheckingIn };
}
