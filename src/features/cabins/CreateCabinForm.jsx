import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Textarea from "../../ui/Textarea";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCabin } from "../../services/apiCabins.js";
import toast from "react-hot-toast";
import FormRow from "../../ui/FormRow.jsx";

function CreateCabinForm() {
  // 📌 : now it's time to set up that React Hook Form
  // library ( npm install react-hook-form )

  // 📍 : notice that we didn't make any of these inputs here
  // Controlled Elements so we don't have any State variable for
  // any of them, and we won't need to create one Because now we
  // will handle everything about this form using this library
  // that we just installed 👇
  // 📌 Manually Reset the form, so right after the form has been submitted, let's also reset it so to empty all the fields.
  const { register, handleSubmit, reset, getValues, formState } = useForm();

  const { errors } = formState;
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
  const { mutate, isLoading: isCreating } = useMutation({
    // mutationFn: (newCabin) => createCabin(newCabin) 👇
    mutationFn: createCabin,
    onSuccess: () => {
      toast.success("Cabin successfully created!");
      queryClient.invalidateQueries({ queryKey: ["cabins"] }); // ✅ correct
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
    // For debugging
    console.log(data);
    console.log("Selected image:", data.image[0]);

    // Pass everything, but replace `image` with the actual file object
    mutate({ ...data, image: data.image[0] });
  }

  // 📌  This function here is not really that useful so logging something to the console
  // is not really that important, and this is the only thing that we need this function for
  // right now, Since the "errors" are coming from "formState", but anyway we'll just leave it here
  // so that we know this is exists  👇 .
  function onError(errors) {
    console.log(errors);
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit, onError)}>
      <FormRow label="Cabin name" error={errors?.name?.message}>
        <Input
          type="text"
          id="name"
          disabled={isCreating}
          {...register("name", {
            required: "This field is required",
          })}
        />
      </FormRow>

      <FormRow label="Maximum capacity" error={errors?.maxCapacity?.message}>
        <Input
          type="number"
          id="maxCapacity"
          disabled={isCreating}
          {...register("maxCapacity", {
            required: "This field is required",
            //📌: we can also set the minimum value ( or maxValue )
            min: {
              value: 1,
              // 📌👇 : in case the validation fails
              message: "Capacity should be at least one",
            },
          })}
        />
      </FormRow>

      <FormRow label="Regular price" error={errors?.regularPrice?.message}>
        <Input
          type="number"
          id="regularPrice"
          disabled={isCreating}
          {...register("regularPrice", {
            required: "This field is required",
            min: {
              value: 1,
              // ✅ better message
              message: "Regular price should be at least 1",
            },
          })}
        />
      </FormRow>

      <FormRow label="Discount" error={errors?.discount?.message}>
        <Input
          type="number"
          id="discount"
          disabled={isCreating}
          defaultValue={0}
          {...register("discount", {
            required: "This field is required",
            validate: (value) =>
              value <= getValues().regularPrice ||
              "Discount should be less than regular price",
          })}
        />
      </FormRow>

      <FormRow
        label="Description for website"
        error={errors?.description?.message}
      >
        <Textarea
          type="number"
          id="description"
          disabled={isCreating}
          defaultValue=""
          {...register("description", {
            required: "This field is required",
          })}
        />
      </FormRow>

      {/* 📌 for now just specify the label 👇 */}
      <FormRow label="Cabin photo">
        {/*leave this one for later 👇*/}
        <FileInput
          id="image"
          accept="image/*"
          // type="file" 📌 we'll set it in <FileInput>
          {...register("image", {
            required: "This field is required",
          })}
        />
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
