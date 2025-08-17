import styled from "styled-components";

import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Textarea from "../../ui/Textarea";
import {useForm} from "react-hook-form";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {createCabin} from "../../services/apiCabins.js";
import toast from "react-hot-toast";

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
  // 📌 Manually Reast the form, so right after the form has been submitted, let's also reset it so to empty all the fields.
  const {register, handleSubmit, reset, getValues, formState} = useForm();

  const {errors} = formState;
  console.log(errors);

  // 📌 again we need our queryClient 👇
  const queryClient = useQueryClient();

  // 📌 now we already have :
  // 1. our function on apiCabins
  // 2. row level security policy enabled
  // 3. Now we are ready to use again a mutation
  // so a React Query mutation  ( so whenever
  // we change something just like Deleting in previous lecture
  // or Creating a new row like we're going to do now ) 👇
  const {mutate, isLoading: isCreating} = useMutation({
    // mutationFn: (newCanin) => createCabin(newCanin) 👇
    mutationFn: createCabin,
    onSuccess: () => {
      toast.success("Cabin successfully created!");
      queryClient.invalidateQueries({queryKey: ["cabins"]}); // ✅ correct
      // 📌 : after the Success just call the "reset" function of 👇
      reset();

      // 📌🤔 : you might be wondering why we are not simply doing all that right in the
      // onSubmit Handler
      // 💡 : 1. here we're only doing this if the mutation was successful so only if really
      // the new cabin has been added and 📍 really only after the fact,📍 not immediately
      // which is what would happen in onSubmit
      // 💡 : 2. it's really nice to keep all this code right here outside on the event Handler
      // so just Encapsulate it right here where the mutation is already happening anyway,
      // because this stuff is in a way really related to that mutation so we want to
      // keep them really close, so then onSubmit handler is just really nice and clean.
    },
    // 📌 then we need to again invalidate our queries and the
    // reason for that again is that so right after submitting the
    // form and so right when the new cabin has been created
    // so that it appears then in the UI
    // 📌 basically, whenever this "mutationFn" here happens,
    // we will then want to invalidate the cabin's query again so
    // that this component ( cabinTable.jsx ) basically Re-Fetch
    //
    onError: (err) => {
      toast.error(err.message);
    },
  });

  // 📌 so the data from all the fields what we registered
  //
  function onSubmit(data) {
    // 📌 we get all data that we want from this form,
    // and it was really ez, right ?
    // we didn't have to Create any new State variables and
    // didn't have to attach some Event Handlers Manually
    // all of this work Automatically
    console.log(data);
    // 👆 : That's the reason why this data has exactly the
    // shape of the data that we need to pass in here into
    // Supabase when we want to Create a new Cabin

    // 📌 now it's to ez, so for now we will assume that we don't have any errors in the
    // form so that no fields are empty, and that all the data actually make sense.
    mutate(data);
  }

  function onError(errors) {
    console.log(errors);
  }

  return (
    // second step : specify onSubmit form and call the
    // handle submit function that we also received
    // but here we really need to call it and what we need
    // to call it with is 📌 our function that we want to be
    // called whenever the form is Submitted

    // 📌 this onSubmit will then be called with the
    // actual data
    // 📌 The second function will be called if the validation of the input fields goes wrong
    // which is onError that we right just now
    <Form onSubmit={handleSubmit(onSubmit, onError)}>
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

        {/* 📌 we can add some more stuff here to this register function, and in particular, we can, as the second Argument pass in an object for validation, so here we can do many things but th simplest one is to simply define the required property and here we can actually set an Error message
         */}
        <Input
          type="text"
          id="name"
          {...register("name", {
            required: "This field is required",
          })}
        />
        {errors?.name?.message && <Error>{errors.name.message}</Error>}
      </FormRow>

      <FormRow>
        <Label htmlFor="maxCapacity">Maximum capacity</Label>
        <Input
          type="number"
          id="maxCapacity"
          {...register("maxCapacity", {
            required: "This field is required",
            //📌: we can also set the minimum value ( or maxValue )
            min: {
              value: 1,
              // 📌👇 : in case the validation fails
              message: "Capacity should be at least one"
            }
          })}
        />
      </FormRow>

      <FormRow>
        <Label htmlFor="regularPrice">Regular price</Label>
        <Input
          type="number"
          id="regularPrice"
          {...register("regularPrice", {
            required: "This field is required",
            min: {
              value: 1,
              // 📌👇 : in case the validation fails
              message: "Capacity should be at least one"
            }
          })}
        />
      </FormRow>

      <FormRow>
        <Label htmlFor="discount">Discount</Label>
        <Input
          type="number"
          id="discount"
          defaultValue={0}
          {...register("discount", {
            required: "This field is required",

            // 📌 writing our own custom validation functions 👇
            // and then we write a callback function and this callback gets as an argument the
            // current value that is currently being input in the field , and here we can write
            // any logic that we want and as soon as that logic returns true, them the field
            // will be correctly validated and if the first value is not true the second part
            // will get returned and will be the error message
            // ❓ How do we get the other fields value ?
            // 💡 nice function from useForm, which is called getValues
            // 📌 so this is a nice case for writing our own validate function, but this
            // can really be helpful in all kind of situations
            // ❓ now how do we get these kind of error messages from our console.log here into
            // our Application ? basically we want to display something in the UI,
            // telling the user that something is wrong
            // 💡 we can get this errors once again from useForm hook by using formState and
            // then from that object we can read the errors property
            validate: (value) => value <= getValues().regularPrice || "Discount should be less than regular price"
          })}
        />
      </FormRow>

      <FormRow>
        <Label htmlFor="description">Description for website</Label>
        <Textarea
          type="number"
          id="description"
          defaultValue=""
          {...register("description", {
            required: "This field is required",
          })}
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
        <Button disabled={isCreating}>Add cabin</Button>
      </FormRow>
    </Form>
  );
}

export default CreateCabinForm;
