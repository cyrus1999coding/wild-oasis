import {useSearchParams} from "react-router-dom";
import {subDays} from "date-fns";
import {useQuery} from "@tanstack/react-query";
import {getBookingsAfterDate} from "../../services/apiBookings.js";


export function useRecentBookings() {
  const [searchParams] = useSearchParams()

  // 👇 default case : 7 days
  const numDays = !searchParams.get("last") ? 7 : Number(searchParams.get("last"));

  // 📌 : to pass date in the "getBookingsAfterDate(date)" that is already 7, 30, 90 days ago
  // so we need to calculate that here 💡: Vey handy function that in the functions FNS Package
  const queryDate = subDays(new Date(), numDays).toISOString();

  const {isLoading, data: bookings} = useQuery({
    // ✅ wrap it in a function so React Query calls it when needed
    queryFn: () => getBookingsAfterDate(queryDate),

    // 📍 : We already have a bookings key on the booking Page, So here let's change that
    // queryKey:["bookings"]
    queryKey:["bookings", `last-${numDays}`],
  });

  return {isLoading, bookings}
}
