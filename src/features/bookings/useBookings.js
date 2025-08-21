import {useQuery} from "@tanstack/react-query";
import {getBookings} from "../../services/apiBookings.js";
import {useSearchParams} from "react-router-dom";

export function useBookings(){
  const [searchParams] = useSearchParams();

  //Filter
  const filterValue = searchParams.get("status");
  const filter = !filterValue || filterValue === "all" ? null :
    {field:"status",value:filterValue}
    // {field:"totalPrice",value:5000, method: "gte"}

  //SORT
  const sortByRow = searchParams.get("sortBy") || "startDate-desc";
  const [field, direction] = sortByRow.split("-");
  const sortBy = {field, direction};

  const {
    isLoading,
    data:{data: bookings, count} ,
    error
  } = useQuery({
    queryKey: ["bookings",filter,sortBy], // unique cache key
    queryFn:()=> getBookings({
      filter, sortBy
    }), // fetch function (must return a promise)
  });

  return {isLoading,bookings,error,count}
}


