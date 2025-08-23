import {useState} from "react";
import Button from "../../ui/Button";
import Form from "../../ui/Form";
import Input from "../../ui/Input";
import FormRowVertical from "../../ui/FormRowVertical";
import useLogin from "./useLogin.js";
import SpinnerMini from "../../ui/SpinnerMini.jsx";


function LoginForm() {
  const [email, setEmail] = useState("cryrus1999coding@gmail.com");
  const [password, setPassword] = useState("pesarakdonbalesharnabash");
  const {login, isLoading} = useLogin()

  function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) return;

    // 🧠 Remember this login is a MutateFn, So we can set some options here
    // 📌 in this case we can not add this options right into to "useLogin()"
    // ❌ So we can not clear this fields here, Because in there we don't have access to the
    // state variables in there, 💡: Therefore we need to do that outside

    login({email, password},{
      onSettled:()=>{
        setEmail("");
        setPassword("");
      }
    })
  }

  return (
    <Form onSubmit={handleSubmit}>
      <FormRowVertical label="Email address">
        <Input
          type="email"
          id="email"
          // This makes this form better for password managers
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isLoading}
        />
      </FormRowVertical>
      <FormRowVertical label="Password">
        <Input
          type="password"
          id="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isLoading}
        />
      </FormRowVertical>
      <FormRowVertical>
        <Button size="large" disabled={isLoading}>{!isLoading ? "log in" : <SpinnerMini/>}</Button>
      </FormRowVertical>
    </Form>
  );
}

export default LoginForm;
