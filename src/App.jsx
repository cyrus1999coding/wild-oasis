import styled from "styled-components";
import GlobalStyles from "./styles/GlobalStyles.js";
import Button from "./ui/Button.jsx";
import Input from "./ui/Input.jsx";
import Heading from "./ui/Heading.jsx";
import Row from "./ui/Row.jsx";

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


// 📌 : Different Convention is a bit Different
const StyledApp = styled.div`
  //background-color: orangered;
  padding: 20px;
`

function App() {
  return (
    <>
      {/*📌 : The GlobalStyles Component that we just exported needs to be added to the Component
       tree, but it cannot accept any children so basically we want this to be a sibling of this
       StyledApp
       */}
      <GlobalStyles/>
      <StyledApp>
        <Row>
          <Row
            type="horizontal">
            <Heading
              as="h1">
              The Wild Oasis
            </Heading>

            <div>
              <Heading
                as="h2">
                Check in and out
              </Heading>
              <Button
                onClick={() => {
                  alert("Check in!");
                }}>
                Check in!
              </Button>
              <Button
                variation ="secondary"
                size="small"
                onClick={() => {
                  alert("Check out!");
                }}>
                Check out!
              </Button>
            </div>
          </Row>

          <Row>
            <Heading
              as="h3">
              Form
            </Heading>
            <form>
              <Input
                type="number"
                placeholder="Number of Guests"
              />
              <Input
                type="number"
                placeholder="Number of Guests"
              />
            </form>
          </Row>
        </Row>
      </StyledApp>
    </>
  );
}

export default App;
