import {useQuery} from "@tanstack/react-query";
import {getBookings} from "../../services/apiBookings.js";

export function useBookings(){
  const { isLoading, data: bookings, error } = useQuery({
    queryKey: ["bookings"], // unique cache key
    queryFn: getBookings, // fetch function (must return a promise)
  });

  return {isLoading,bookings,error}
}


