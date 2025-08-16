import styled from "styled-components";
import { useQuery } from "@tanstack/react-query";
import { getCabins } from "../../services/apiCabins.js";
import Spinner from "../../ui/Spinner.jsx";
// import Cabins from "../../pages/Cabins.jsx";
import CabinRow from "./CabinRow.jsx";

const Table = styled.div`
  border: 1px solid var(--color-grey-200);

  font-size: 1.4rem;
  background-color: var(--color-grey-0);
  border-radius: 7px;
  overflow: hidden;
`;

const TableHeader = styled.header`
  display: grid;
  grid-template-columns: 0.6fr 1.8fr 2.2fr 1fr 1fr 1fr;
  column-gap: 2.4rem;
  align-items: center;

  background-color: var(--color-grey-50);
  border-bottom: 1px solid var(--color-grey-100);
  text-transform: uppercase;
  letter-spacing: 0.4px;
  font-weight: 600;
  color: var(--color-grey-600);
  padding: 1.6rem 2.4rem;
`;

function CabinTable() {
  // 📌 we need to pass in an object with two things
  // 1.queryKey : uniquely Identify that we're going to query here
  // it can be a complex array, or it can just be an array with a
  // string, but it needs to be an array this "cabin" is what we
  // will later also see inside our React Query Devtools
  // and again, this is what identifies each data so if later we
  // would use query again on another page with this exact key,
  // then the data would be read from the cache
  // 2.actual query function : this is the function which as
  // the name says, is responsible for actually querying,
  // basically for fetching the data from the API,
  // 📍 the function that we specify here needs to return a promise
  // so in a most simple form we could for example use the fetch
  // API here and then do some Request to some URL here,
  // however, this is not what we're going to do, instead, we will
  // again use the function that we already created

  // 📌 basically make this component 👇 Re-fetch the cabin Data "data: cabins" , so when
  // The state here changes it will again Re-render this table .
  // 📌 so looking at that "data: cabins", This cabins State here in nothing magical
  // it's behind the scenes going to be just React State in the end, so whenever some new data is
  // fetched by React Query, whenever the state updates, then as always the Component will Re-render .
  const { isLoading, data: cabins, error } = useQuery({
    queryKey: ["cabins"],
    // the data out of this A-Sync function will be stored
    // in cached 👇
    queryFn: getCabins,
  });

  if (isLoading) {
    return <Spinner />;
  }

  return (
    <Table role="table">
      <TableHeader role="row">
        <div></div>
        <div>cabin</div>
        <div>capacity</div>
        <div>price</div>
        <div>discount</div>
        <div></div>
      </TableHeader>

      {cabins.map((cabin) => (
        <CabinRow cabin={cabin} key={cabin.id} error={error} />
      ))}
    </Table>
  );
}

export default CabinTable;
