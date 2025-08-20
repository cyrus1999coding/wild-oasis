import { useCabin } from "./useCabins.js";
import Spinner from "../../ui/Spinner.jsx";
import CabinRow from "./CabinRow.jsx";
import Table from "../../ui/Table.jsx";
import Menus from "../../ui/Menus.jsx";
import { useSearchParams } from "react-router-dom";
import Empty from "../../ui/Empty.jsx";

export default function CabinTable() {
  const { isLoading, cabins, error } = useCabin();
  const [searchParams] = useSearchParams();

  // Show loading spinner
  if (isLoading) return <Spinner />;
  if(!cabins.length) return <Empty resourceName="cabins" />

  // Show error message if fetch failed
  if (error) return <p>Failed to load cabins 😢</p>;

  // 1️⃣ Filter cabins based on discount query param
  const filterValue = searchParams.get("discount") || "all";
  let filteredCabins = cabins;

  if (filterValue === "no-discount") {
    filteredCabins = cabins.filter(cabin => cabin.discount === 0);
  }

  if (filterValue === "with-discount") {
    filteredCabins = cabins.filter(cabin => cabin.discount > 0);
  }

  // 2️⃣ Sort cabins based on sortBy query param
  const sortBy = searchParams.get("sortBy") || "startDay-asc";
  const [field, direction] = sortBy.split("-"); // e.g., ["price", "desc"]

  const modifier = direction === "asc" ? 1 : -1;
  const sortedCabins = filteredCabins.sort(
    (a, b) => (a[field] - b[field]) * modifier // numeric comparison, flips for desc
  );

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
          data={sortedCabins} // render filtered & sorted cabins
          render={(cabin) => <CabinRow cabin={cabin} key={cabin.id} />}
        />
      </Table>
    </Menus>
  );
}
