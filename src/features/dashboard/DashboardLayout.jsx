import styled from "styled-components";
import {useRecentBookings} from "./useRecentBookings.js";
import {useRecentStays} from "./useRecentStays.js";
import Spinner from "../../ui/Spinner.jsx";
import Stats from "./Stats.jsx";
import {useCabin} from "../cabins/useCabins.js";
import SalesChart from "./SalesChart.jsx";
import DurationChart from "./DurationChart.jsx";

const StyledDashboardLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  grid-template-rows: auto 34rem auto;
  gap: 2.4rem;
`;

// 📌 Bookings vs Stays:
// 1. Bookings = sales (e.g. 50 bookings in 30 days, some for future dates).
// 2. Stays = actual check-ins (based on start date + checked-in/out status).
// 🧠 Bookings = sales, Stays = guests in hotel.
// 💡 Both are needed separately for stats & charts.

function DashboardLayout() {
  const {bookings, isLoading: isLoading1} = useRecentBookings();
  const {stays, confirmedStays, isLoading: isLoading2, numDays} = useRecentStays();

  // 📌 for the num cabins we need to use the useCabins Hook
  // ✅ That's no problem at all, That's why we have that re-usable hook
  const {cabins, isLoading: isLoading3} = useCabin()

  if (isLoading1 || isLoading2 || isLoading3) return <Spinner/>;

  console.log(bookings, stays, confirmedStays);

  return (
    <StyledDashboardLayout>
      <Stats
        bookings={bookings} confirmedStays={confirmedStays} numDays={numDays} cabinCount={cabins.length}
      />
      <div>Today's activity</div>
      <DurationChart confirmedStays={confirmedStays}/>
      <SalesChart bookings={bookings} numDays={numDays}/>
    </StyledDashboardLayout>
  );
}

export default DashboardLayout;
