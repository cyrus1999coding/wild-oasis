import {useQuery} from "@tanstack/react-query";
import {getBooking} from "../../services/apiBookings.js";
import {useParams} from "react-router-dom";

export function useBooking() {
  // Read bookingId from URL directly using useParams
  // Keeps the hook self-contained without relying on props
  const { bookingId } = useParams();

  const { isLoading, data: booking, error } = useQuery({
    queryKey: ["booking",bookingId],           // unique cache key
    queryFn: () => getBooking(bookingId), // fetch booking by ID

    // 📌 Remember that React Query by default will try to fetch data three times
    // in case that it fails in the beginning but sometimes that might not make
    // so much sense 👇
    retry: false
  });

  return { isLoading, booking, error };
}



