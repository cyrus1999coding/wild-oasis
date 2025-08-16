import styled from "styled-components";

import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Textarea from "../../ui/Textarea";
import {useForm} from "react-hook-form";

const FormRow = styled.div`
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

function CreateCabinForm() {
  // 📌 : now it's time to set up that React Hook Form
  // library ( npm install react-hook-form )

  // 📍 : notice that we didn't make any of these inputs here
  // Controlled Elements so we don't have any State variable for
  // any of them, and we won't need to create one Because now we
  // will handle everything about this form using this library
  // that we just installed 👇
  const {register, handleSubmit} = useForm();

  // 📌 so the data from all the fields what we registered
  //
  function onSubmit(data) {
    // 📌 we get all data that we want from this form,
    // and it was really ez, right ?
    // we didn't have to Create any new State variables and
    // didn't have to attach some Event Handlers Manually
    // all of this work Automatically
    console.log(data)
  }

  return (
    // second step : specify onSubmit form and call the
    // handle submit function that we also received
    // but here we really need to call it and what we need
    // to call it with is 📌 our function that we want to be
    // called whenever the form is Submitted

    // 📌 this onSubmit will then be called with the
    // actual data
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormRow>
        <Label htmlFor="name">Cabin name</Label>
        {/* 📌 with this React Hook Form,
          and result of calling this register will be these
           Props that we can see in Component Devtool Tap ,
           which is onBlur: f(){} , onChange: f(){}

           first step : Register All the input fields that we
            actually want to react hook form to Handle

            📍 : this register can become a bit more
            complex by adding some validators, and we can then
            also Handle the result of an Error when
            Submitting the form we'll that for a bit later
         */}
        <Input
          type="text"
          id="name"
          {...register("name")}
        />
      </FormRow>

      <FormRow>
        <Label htmlFor="maxCapacity">Maximum capacity</Label>
        <Input
          type="number"
          id="maxCapacity"
          {...register("maxCapacity")}
        />
      </FormRow>

      <FormRow>
        <Label htmlFor="regularPrice">Regular price</Label>
        <Input
          type="number"
          id="regularPrice"
          {...register("regularPrice")}
        />
      </FormRow>

      <FormRow>
        <Label htmlFor="discount">Discount</Label>
        <Input
          type="number"
          id="discount"
          defaultValue={0}
          {...register("discount")}
        />
      </FormRow>

      <FormRow>
        <Label htmlFor="description">Description for website</Label>
        <Textarea
          type="number"
          id="description"
          defaultValue=""
          {...register("description")}
        />
      </FormRow>

      <FormRow>
        <Label htmlFor="image">Cabin photo</Label>
        {/*leave this one for later 👇*/}
        <FileInput id="image" accept="image/*"/>
      </FormRow>

      <FormRow>
        {/* type is an HTML attribute! */}
        {/* type="reset" is just Regular HTML 👇 */}
        <Button variation="secondary" type="reset">
          Cancel
        </Button>
        <Button>Edit cabin</Button>
      </FormRow>
    </Form>
  );
}

export default CreateCabinForm;
