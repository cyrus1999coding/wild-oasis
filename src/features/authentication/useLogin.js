import {useMutation, useQueryClient} from "@tanstack/react-query";
import {login as loginApi} from "../../services/apiAuth.js";
import {useNavigate} from "react-router-dom";
import toast from "react-hot-toast";

function useLogin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate()

  const {mutate: login, isLoading} = useMutation({
    mutationFn: ({email, password}) => loginApi({
      email,
      password
    }),

    // 📌 Here we can also log the new user to the console, Because remember that here in the
    // "onSuccess" Handler we can actually get the data that was received from the function as
    // an input

    // This basically allows us to manually set some data into the React Query Cache
    onSuccess: (user) => {
      queryClient.setQueriesData(["user", user])
      navigate("/dashboard");
    },

    // 📌 We'll receive the err Object which will be whatever the error will be is returned
    // from mutationFn, So that's then going to be this "Error(error.message)" right in
    // apiAuth.js with that error message
    onError: err => {
      console.error("Error", err)
      toast.error("Provided email or password are incorrect");
    }

  })

  return {login, isLoading}

}

export default useLogin;