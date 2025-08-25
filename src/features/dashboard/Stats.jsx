import Stat from "./Stat.jsx";
import {HiOutlineBanknotes, HiOutlineBriefcase, HiOutlineCalendarDays, HiOutlineChartBar} from "react-icons/hi2";
import {formatCurrency} from "../../utils/helpers.js";


// 📌: We can get numDays, from any of these :
// 1. useRecentBooking(); ( we already did that in there )
// 2. useRecentStays();


function Stats({bookings, confirmedStays, numDays, cabinCount}) {
  // 1. Number of bookings
  const numBookings = bookings.length;

  // 2. total sales
  const sales = bookings.reduce((acc, cur) => acc + cur.totalPrice, 0);

  // 3. total check ins
  const checkins = confirmedStays.length;

  // 3. Occupancy rate ( a bit more difficult, but we're going to use nice trick,
  // that ❌NOT 100% accurate but keep it simple)
  // num checked-in nights / all available nights
  const occupation = confirmedStays.reduce((acc, cur) => acc + cur.numNights, 0) / (numDays * cabinCount);

  // 📌 Number of available nights are NOT 7, 30, 90
  // But 💡 : 90 times the number of cabins ( which we have 8 cabins )
  // ✅👆 : So that's the number of stays that we could have sold ( num days * num cabins )

  return (
    <>
      <Stat
        title="Bookings"
        color="blue"
        icon={<HiOutlineBriefcase/>}
        value={numBookings}
      />
      <Stat
        title="Sales"
        color="green"
        icon={<HiOutlineBanknotes/>}
        value={formatCurrency(sales)}
      />
      <Stat
        title="Check ins"
        color="indigo"
        icon={<HiOutlineCalendarDays/>}
        value={checkins}
      />
      <Stat
        title="Occupancy rate"
        color="yellow"
        icon={<HiOutlineChartBar/>}
        value={Math.round(occupation * 100 ) + "%" }
      />

    </>
  );
}

export default Stats;
