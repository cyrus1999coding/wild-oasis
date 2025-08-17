import {Outlet} from "react-router-dom";
import Sidebar from "./Sidebar.jsx";
import Header from "./Header.jsx";
import styled from "styled-components";

const StyledAppLayout = styled.div`
  display: grid;
  height: 100vh ;
  grid-template-columns: 26rem 1fr;
  grid-template-rows: auto 1fr ;
`

const Main = styled.main`
  background-color: var(--color-grey-50);
  padding: 4rem 4.8rem 6.4rem;
  overflow: auto;
`
const Container = styled.div`
  max-width: 120rem;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
`


function AppLayout() {
  return (
    <StyledAppLayout>
      <Header/>
      <Sidebar/>
      <Main>
        {/*
          📌 Display child Routes in this <AppLayout/>
          for example http://localhost:5173/account
        */}

        {/*
          📌 http://localhost:5173/account & http://localhost:5173/* are outside of this
          <AppLayout/> so <Outlet/> is not working for them because that's not a child route
          of the layout route in App.jsx
        */}
        <Container>
          <Outlet/>
        </Container>
      </Main>
    </StyledAppLayout>
  );
}

export default AppLayout;
