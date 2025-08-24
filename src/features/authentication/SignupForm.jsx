import Button from "../../ui/Button";
import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import Input from "../../ui/Input";
import {useForm} from "react-hook-form";
import {useSignup} from "./useSignup.js";

// Email regex: /\S+@\S+\.\S+/

function SignupForm() {
  const {signup, isLoading} = useSignup()

  const {register, formState, getValues, handleSubmit, reset} = useForm();
  const {errors} = formState;

  // 📌 onSubmit receives all form data
  function onSubmit({fullName, email, password}) {
    signup({fullName, email, password}, {
      // TODO : 👇 LINE BELOW HAVE SOME PROB, I DON'T KNOW IT GET FIXED OR NOT "SESSION NULL , USER OK !"
      onSettled: () => reset(),
    })
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      {/* Full name */}
      <FormRow label="Full name" error={errors?.fullName?.message}>
        <Input
          type="text"
          id="fullName"
          disabled={isLoading}
          {...register("fullName", {
            required: "This field is required",
          })}
        />
      </FormRow>

      {/* Email */}
      <FormRow label="Email address" error={errors?.email?.message}>
        <Input
          type="email"
          id="email"
          disabled={isLoading}
          {...register("email", {
            required: "This field is required",
            pattern: {
              value: /\S+@\S+\.\S+/,
              message: "Please enter a valid email address",
            },
          })}
        />
      </FormRow>

      {/* Password */}
      <FormRow
        label="Password (min 8 characters)"
        error={errors?.password?.message}
      >
        <Input
          type="password"
          id="password"
          disabled={isLoading}
          {...register("password", {
            required: "This field is required",
            minLength: {
              value: 8,
              message: "Password must be at least 8 characters",
            },
          })}
        />
      </FormRow>

      {/* Confirm password */}
      <FormRow
        label="Repeat password"
        error={errors?.passwordConfirm?.message}
      >
        <Input
          type="password"
          id="passwordConfirm"
          disabled={isLoading}
          {...register("passwordConfirm", {
            required: "This field is required",
            validate: (value) =>
              value === getValues().password || "Passwords need to match",
          })}
        />
      </FormRow>

      {/* Actions */}
      <FormRow>

        {/* 📌 : Even tho this is a button with type reset, This will actually only
        ✅ clear all the input fields, But ❌ Not the error messages
        but 💡 : the built-in reset function that is part of React Hook Form will actually
        do that as well
         */}
        <Button variation="secondary" type="reset" disabled={isLoading} onClick={reset}>
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>Create new user</Button>
      </FormRow>
    </Form>
  );
}

export default SignupForm;
