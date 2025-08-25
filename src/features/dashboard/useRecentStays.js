import {useSearchParams} from "react-router-dom";
import {subDays} from "date-fns";
import {useQuery} from "@tanstack/react-query";
import {getStaysAfterDate} from "../../services/apiBookings.js";


export function useRecentStays() {
  const [searchParams] = useSearchParams()

  const numDays = !searchParams.get("last") ? 7 : Number(searchParams.get("last"));

  const queryDate = subDays(new Date(), numDays).toISOString();

  const {isLoading, data: stays} = useQuery({
    queryFn: () => getStaysAfterDate(queryDate),
    queryKey: ["stays", `last-${numDays}`],
  });

  // 📌 : Here we will also need some additional computing, which is to calculate only the
  // confirmed stays ( SO the ones that are NOT unconfirmed ) .
  // 📌 : We need to know about this because the guest might actually never show up at our hotel
  // So then that booking stays unconfirmed forever, and in some situations, in our Dashboard
  // We're interested only in these confirmed stays
  const confirmedStays = stays?.filter(stay => stay.status === "checked-in" || stay.status === "checked-out");

  return {isLoading, stays, confirmedStays, numDays}
}
