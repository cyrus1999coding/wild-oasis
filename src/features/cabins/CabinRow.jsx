import styled from "styled-components";
import { HiPencil, HiSquare2Stack, HiTrash } from "react-icons/hi2";

import { useDeleteCabin } from "./useDeleteCabin.js";
import { useCreateCabin } from "./useCreateCabin.js";
import { formatCurrency } from "../../utils/helpers.js";

import CreateCabinForm from "./CreateCabinForm.jsx";
import Modal from "../../ui/Modal.jsx";
import ConfirmDelete from "../../ui/ConfirmDelete.jsx";
import Table from "../../ui/Table.jsx";
import Menus from "../../ui/Menus.jsx";

// =======================
// Styled Components
// =======================

// Cabin image
const Img = styled.img`
  display: block;
  width: 6.4rem;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  object-position: center;
  transform: scale(1.5) translateX(-7px);
`;

// Cabin name
const Cabin = styled.div`
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
  font-family: "Sono";
`;

// Cabin regular price
const Price = styled.div`
  font-family: "Sono";
  font-weight: 600;
`;

// Cabin discount price
const Discount = styled.div`
  font-family: "Sono";
  font-weight: 500;
  color: var(--color-green-700);
`;

// =======================
// Main Component
// =======================

/**
 * Component representing a single row in the cabins table.
 * Displays cabin details like image, name, capacity, price, discount,
 * and provides a dropdown menu for actions (duplicate, edit, delete).
 */
function CabinRow({ cabin }) {
  const { isDeleting, deleteCabin } = useDeleteCabin(); // Custom hook for deletion
  const { isCreating, createCabin } = useCreateCabin(); // Custom hook for duplication

  const { id: cabinId, name, maxCapacity, regularPrice, discount, image, description } = cabin;

  /**
   * Duplicates the cabin by creating a new entry with the same details.
   */
  function handleDuplicate() {
    createCabin({
      name: `Copy of ${name}`,
      maxCapacity,
      regularPrice,
      discount,
      image,
      description,
    });
  }

  return (
    <Table.Row>
      {/* Cabin image */}
      <Img src={image} alt={name} />

      {/* Cabin name */}
      <Cabin>{name}</Cabin>

      {/* Maximum capacity */}
      <div>Fits up to {maxCapacity} guests</div>

      {/* Price */}
      <Price>{formatCurrency(regularPrice)}</Price>

      {/* Discount (if available) */}
      {discount ? <Discount>{formatCurrency(discount)}</Discount> : <span>&mdash;</span>}

      {/* Actions Menu */}
      <div>
        <Modal>
          <Menus.Menu>
            {/* Toggle button for dropdown */}
            <Menus.Toggle id={cabinId} />

            {/* Dropdown menu list */}
            <Menus.List id={cabinId}>
              {/* Duplicate button */}
              <Menus.Button icon={<HiSquare2Stack />} onClick={handleDuplicate}>
                Duplicate
              </Menus.Button>

              {/* Edit button opens a modal */}
              <Modal.Open opens="edit">
                <Menus.Button icon={<HiPencil />}>Edit</Menus.Button>
              </Modal.Open>

              {/* Delete button opens a modal */}
              <Modal.Open opens="delete">
                <Menus.Button icon={<HiTrash />}>Delete</Menus.Button>
              </Modal.Open>
            </Menus.List>

            {/* Edit Modal Window */}
            <Modal.Window name="edit">
              <CreateCabinForm cabinToEdit={cabin} />
            </Modal.Window>

            {/* Delete Confirmation Modal */}
            <Modal.Window name="delete">
              <ConfirmDelete
                resourceName="cabins"
                disabled={isDeleting}
                onConfirm={() => deleteCabin(cabinId)}
              />
            </Modal.Window>
          </Menus.Menu>
        </Modal>
      </div>
    </Table.Row>
  );
}

export default CabinRow;
