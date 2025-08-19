import Button from "../../ui/Button.jsx";
// import CreateCabinForm from "./CreateCabinForm.jsx";
import {useState} from "react";
import Modal from "../../ui/Modal.jsx";
import CreateCabinForm from "./CreateCabinForm.jsx";
import CabinTable from "./CabinTable.jsx";

function AddCabin() {
  return (
    <Modal>
      {/*📌 therefore each of this buttons needs to know which window it should actually open */}
      <Modal.Open opens="cabin-form">
        <Button>Add new cabin</Button>
      </Modal.Open>
      <Modal.Window name="cabin-form">
        <CreateCabinForm/>
      </Modal.Window>

      {/*📍 We want the user of tho modal component to be able to do this basically, have a multiple modal
       windows */}
      <Modal.Open opens="table">
        <Button>Show a table</Button>
      </Modal.Open>
      <Modal.Window name="table">
        <CabinTable/>
      </Modal.Window>
    </Modal>
  )
}


// function AddCabin() {
//   const [isOpenModal, setIsOpenModal] = useState(false);
//   return (
//     <div>
//       <Button
//         onClick={() => setIsOpenModal(isOpenModal => !isOpenModal)}>
//         Add new cabin
//       </Button>
//       {isOpenModal &&
//         <Modal onClose={()=>setIsOpenModal(false)}>
//           <CreateCabinForm onCloseModal={()=>setIsOpenModal(false)}/>
//         </Modal>
//       }
//     </div>
//   )
// }

export default AddCabin;