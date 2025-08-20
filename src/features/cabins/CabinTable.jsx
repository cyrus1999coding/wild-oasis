import {useCabin} from "./useCabins.js";
import Spinner from "../../ui/Spinner.jsx";
import CabinRow from "./CabinRow.jsx";
import Table from "../../ui/Table.jsx";
import Menus from "../../ui/Menus.jsx";
import {useSearchParams} from "react-router-dom";

export default function CabinTable() {
  const {isLoading, cabins, error} = useCabin();
  const [searchParams] = useSearchParams();

  if (isLoading) return <Spinner/>;
  if (error) return <p>Failed to load cabins 😢</p>; // optional error UI

  const filterValue = searchParams.get("discount") || "all";

  let filteredCabins = cabins;

  if (filterValue === "no-discount") {
    filteredCabins = cabins.filter((cabin) => cabin.discount === 0);
  }

  if (filterValue === "with-discount") {
    filteredCabins = cabins.filter((cabin) => cabin.discount > 0);
  }
  return (
    <Menus>

    <Table columns="0.6fr 1.8fr 2.2fr 1fr 1fr 1fr">
      <Table.Header>
        <div></div>
        <div>cabin</div>
        <div>capacity</div>
        <div>price</div>
        <div>discount</div>
        <div></div>
      </Table.Header>

      <Table.Body
        // data={cabins}
        data={filteredCabins}
        render={(cabin) => (
        <CabinRow cabin={cabin} key={cabin.id}/>
      )}/>
    </Table>

    </Menus>
  );
}
