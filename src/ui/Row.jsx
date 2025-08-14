import styled, {css} from "styled-components";

const Row = styled.div`
  display: flex;

  ${props => props.type === "horizontal" && css`
    justify-content: space-between;
    align-items: center;
  `}

  ${props => props.type === "vertical" && css`
    flex-direction: column;
    gap: 1.6rem;
  `}
`;

// 📌 this is for React not Styled Component : on any React Component, we can actually set
// default Props, we never used this before because usually when we define Props or when we want
// to define Props in a Regular Component then we do it like function Row({test = "test..."}) so
// this is how would we define default Props usually when we write our own Components so using
// this Destructuring Syntax but here since we define it in another way, we can't do that
Row.defaultProps = {
  type: "vertical",
}

export default Row;