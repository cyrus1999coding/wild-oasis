import {useQuery} from "@tanstack/react-query";
import {getCabins} from "../../services/apiCabins.js";

// Todo : Wrong function name it should be useCabins, but nvm it's working well
export function useCabin() {
  const {isLoading, data: cabins, error} = useQuery({
    queryKey: ["cabins"], // unique cache key
    queryFn: getCabins, // fetch function (must return a promise)
  });

  return {isLoading, cabins, error}
}


