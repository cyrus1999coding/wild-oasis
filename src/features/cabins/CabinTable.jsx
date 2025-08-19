import {useCabin} from "./useCabins.js";
import Spinner from "../../ui/Spinner.jsx";
import styled from "styled-components";
import CabinRow from "./CabinRow.jsx";
import Table from "../../ui/Table.jsx";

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

export default function CabinTable() {
  const {isLoading, cabins, error} = useCabin();

  if (isLoading) return <Spinner/>;
  if (error) return <p>Failed to load cabins 😢</p>; // optional error UI

  return (
    <Table columns="0.6fr 1.8fr 2.2fr 1fr 1fr 1fr">
      <Table.Header>
        <div></div>
        <div>cabin</div>
        <div>capacity</div>
        <div>price</div>
        <div>discount</div>
        <div></div>
      </Table.Header>

      {/*📌 We could do this, However is kind of ugly and we can do it in a much better way*/}
      <Table.Body>
        {cabins.map((cabin) => (
          <CabinRow cabin={cabin} key={cabin.id}/>
        ))}
      </Table.Body>
    </Table>
  );
}
