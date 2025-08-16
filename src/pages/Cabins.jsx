import Heading from "../ui/Heading";
import Row from "../ui/Row";
import CabinTable from "../features/cabins/CabinTable.jsx";
import Button from "../ui/Button.jsx";
import {useState} from "react";
import CreateCabinForm from "../features/cabins/CreateCabinForm.jsx";

function Cabins() {
  // 📌 again just temporarily 👇
  const [showForm, setShowForm] = useState(false)

  // 📌 instead of manually fetching the data in a useEffect like
  // we did here 👇 we will now let React Query do this work
  // useEffect(function () {
  //   getCabins().then((data) => console.log(data))
  // }, [])

  return (
    // 📌 cause pages go on Outlet we should not return extra
    // element in the AppLayout
    <>
      <Row type="horizontal">
        <Heading as="h1">All cabins</Heading>
        <p>Filter / Sort</p>
        {/*<img src="https://ongueccokprfmcvttnak.supabase.co/storage/v1/object/public/cabin-images/cabin-001.jpg" alt="cabin-001"/>*/}
      </Row>

      <Row>
        <CabinTable/>
        {/* 📌 we temporarily do it like this because later we
        will place this form in a modal, but for now let's just temporarily do it like this 👇
        */}
        <Button
          onClick={() => setShowForm(show => !show)}>
          Add new cabin
        </Button>
        {showForm && <CreateCabinForm />}
      </Row>
    </>
  )
    ;
}

export default Cabins;
