import styled from "styled-components";
import {formatCurrency} from "../../utils/helpers.js";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {deleteCabin} from "../../services/apiCabins.js";
import toast from "react-hot-toast";

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 0.6fr 1.8fr 2.2fr 1fr 1fr 1fr;
  column-gap: 2.4rem;
  align-items: center;
  padding: 1.4rem 2.4rem;

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-100);
  }
`;

const Img = styled.img`
  display: block;
  width: 6.4rem;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  object-position: center;
  transform: scale(1.5) translateX(-7px);
`;

const Cabin = styled.div`
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
  font-family: "Sono";
`;

const Price = styled.div`
  font-family: "Sono";
  font-weight: 600;
`;

const Discount = styled.div`
  font-family: "Sono";
  font-weight: 500;
  color: var(--color-green-700);
`;

function CabinRow({cabin}) {
  const {id: cabinId, name, maxCapacity, regularPrice, discount, image} = cabin;

  const queryClient = useQueryClient();

  // 📌 the way that we do mutations is not by doing useQuery
  // but useMutation 👇
  // in there again, we need to pass in an object
  // 1.The first element should be the mutation function
  const {isLoading: isDeleting, mutate} = useMutation({
    // mutationFn: (id) => deleteCabin(id),
    mutationFn: deleteCabin,

    // 📌 we can make it special or at least a bit more helpful by also invalidating the cache as soon as the mutation is done
    onSuccess: () => {
      toast.success("Cabin's successfully deleted");

      // 📌 thia invalidate queries function actually needs to be called on
      // the query client, so how do we get Access to the query Client instance on
      // App,jsx ?
      // 💡 for that we have a special hook " useQueryClient " and so now in here we
      // can say 👇
      queryClient.invalidateQueries({queryKey: ["cabins"]}); // match CabinTable
    },

    // 📌 beside the onSuccess Handler, we also have onError Handler 👇
    onError: (error) => toast.error(error.message),
  })
  return (
    <TableRow role="row">
      <Img src={image}/>
      <Cabin>{name}</Cabin>
      <div>Fits up to {maxCapacity} guests</div>
      <Price>{formatCurrency(regularPrice)}</Price>
      <Discount>{formatCurrency(discount)}</Discount>
      <button
        onClick={() => mutate(cabinId)}
        disabled={isDeleting}>
        Delete
      </button>
    </TableRow>
  )
}

export default CabinRow