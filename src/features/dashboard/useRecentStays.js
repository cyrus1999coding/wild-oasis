import {useSearchParams} from "react-router-dom";
import {subDays} from "date-fns";
import {useQuery} from "@tanstack/react-query";
import {getStaysAfterDate} from "../../services/apiBookings.js";


export function useRecentStays() {
  const [searchParams] = useSearchParams()

  const numDays = !searchParams.get("last") ? 7 : Number(searchParams.get("last"));

  const queryDate = subDays(new Date(), numDays).toISOString();

  // 📌 Since we don't need the stays themselves, We could probably have built a better query
  // where we also only select actually these stays that fit this condition here in the "confirmedStays"

  const {isLoading, data: stays} = useQuery({
    queryFn: () => getStaysAfterDate(queryDate),
    queryKey: ["stays", `last-${numDays}`],
  });

  const confirmedStays = stays?.filter(stay => stay.status === "checked-in" || stay.status === "checked-out");

  return {isLoading, stays, confirmedStays, numDays}
}
