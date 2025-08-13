import styled from "styled-components";

/*
 📌 this css that we just wrote , is of course only scoped to this exact Component, which eliminates all the problems of global css that we talked about earlier such as name collisions between class named of for example, another developer changing the class without some other developer knowing about that, which would create all sort of problems
 */
/*
 📌 in order for this css here to actually have this styling So where it looks like actual
 css, we need a special vs code extension "vscode-styled-component"
*/

/*
📌 what's really cool and really  helpful about this is that there styled components
actually are able to receive All the same Props that the regular HTML or JSX elements
can receive
⚡ before in we were to create our own Button Component, then we would have to manually
accept the onClick prop in there and then pass it to the regular HTML Element, so we did that
many times before, But here again, we don't need to do that
*/
const Title = styled.h1`
    font-size: 30px;
    font-weight: 600;
    background-color: yellow;
`;

const Button = styled.button`
    font-size: 1.4rem;
    padding: 1.2rem 1.6rem;
    font-weight: 500;
    border-radius: 7px;
    border: none;
    background-color: purple;
    color: white;
    margin: 20px;
    cursor: pointer;
`;
const Input = styled.input`
    border: 1px solid #ddd;
    border-radius: 5px;
    padding: 0.8rem 1.2rem;
`;

// 📌 : Different Convention is a bit Different
const StyledApp = styled.div`
    background-color: orangered;
    padding: 20px;
`

function App() {
  return (
    <StyledApp>
      <Title>The Wild Oasis</Title>
      <Button onClick={() => {
        alert("Check in!");
      }}>
        Check in!
      </Button>
      <Button onClick={() => {
        alert("Check out!");
      }}>
        Check out!
      </Button>
      <Input type="number" placeholder="Number of Guests"/>
    </StyledApp>
  );
}

export default App;
