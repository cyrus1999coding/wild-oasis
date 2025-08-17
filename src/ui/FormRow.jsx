import Input from "./Input.jsx";
import { styled } from "styled-components";

const StyledFormRow = styled.div`
  display: grid;
  align-items: center;
  grid-template-columns: 24rem 1fr 1.2fr;
  gap: 2.4rem;

  padding: 1.2rem 0;

  &:first-child {
    padding-top: 0;
  }

  &:last-child {
    padding-bottom: 0;
  }

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-100);
  }

  &:has(button) {
    display: flex;
    justify-content: flex-end;
    gap: 1.2rem;
  }
`;

const Label = styled.label`
  font-weight: 500;
`;

const Error = styled.span`
  font-size: 1.4rem;
  color: var(--color-red-700);
`;

// 📌 our trick, FormRow ==> StyledFormRow
function FormRow({ label, error, children }) {
  // 📌 This htmlFor="name" is basically always the id of the
  // input so the way that this works is that when we then
  // click the label, the input will be selected
  // 💡 The way we can access that id here is by using a nice
  // trick that we have never talked about, and that we never used
  return (
    <StyledFormRow>
      {label && <Label htmlFor={children.props.id}>{label}</Label>}
      {children}
      {error && <Error>{error}</Error>}
    </StyledFormRow>
  );
}

// 💡 👇 This Input here is what will be the children :
// <Input
//   type="text"
//   id="name"
//   {...register("name", {
//     required: "This field is required",
//   })}
// />

// 💡 👇 since we now we have only one children, we can
// actually do this : children.props.id

export default FormRow;
