import styled from "styled-components";
import {useRecentBookings} from "./useRecentBookings.js";
import Spinner from "../../ui/Spinner.jsx";

const StyledDashboardLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  grid-template-rows: auto 34rem auto;
  gap: 2.4rem;
`;

// 📌 It is really important to distinguish between this two types of data :
// 1.bookings
// Are actual sales for example for the last 30 days, the hotel might have sold 50 bookings online
// But mybe 30 of this guests will only arrive and check into the hotel in the far future, like
// month or even a year after they have booked the booking

// 2.stays
// Actual checkins of guests as they arrive for their bookings in our hotel, and we can
// identify stays simply by their start data together with the status of either checked in or
// checked out

// 🧠 As a summary :
// a booking is an actual sale
// while a stay is a guest actually staying in the hotel
// 💡 : This things are vey different, and we need them for different parts of our statistics
// and also charts

function DashboardLayout() {
  const  {bookings, isLoading} = useRecentBookings()
  if (isLoading) return <Spinner />

  console.log(bookings);

  return (
    <StyledDashboardLayout>
      <div>Statistics</div>
      <div>Today's activity</div>
      <div>chart stay duration</div>
      <div>chart sales</div>
    </StyledDashboardLayout>
  )
}

export default DashboardLayout;