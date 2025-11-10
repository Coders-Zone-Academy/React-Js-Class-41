import { useForm } from "react-hook-form";
import FormInput from "./FormInput";
import style from "./RegisterForm.module.css";

const RegisterForm = () => {
  const emailRegex = /^\S+@\S+\.\S+$/;
  const passwordRegex = /^(?=.*[a-z])(?=.*[0-9])(?=.*[A-Z]).{9}$/;
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm({ mode: "onChange" });

  const onSubmit = (data) => {
    console.log(data);
    reset();
  };

  const newPassword = watch("password");

  const inputs = [
    {
      id: 1,
      name: "email",
      type: "text",
      label: "Email is: ",
      placeholder: "example: user@gmail.com",
      bond: "first",
      register: register,
      validations: {
        pattern: {
          value: emailRegex,
          message: "It should be a valid email.",
        },
      },
      error: errors.email,
    },
    {
      id: 2,
      name: "password",
      type: "password",
      label: "password is: ",
      placeholder: "please enter a password",
      bond: "second",
      register: register,
      validations: {
        pattern: {
          value: passwordRegex,
          message:
            "Password should be 9 characters and include at least 1 uppercase letter, 1 lowercase letter and 1 number.",
        },
      },
      error: errors.password,
    },
    {
      id: 3,
      name: "confirmPassword",
      type: "password",
      label: "Confirm Password: ",
      placeholder: "please confirm your password",
      bond: "third",
      register: register,
      validations: {
        validate: (value) => {
          return value === newPassword || "passwords dont match";
        },
      },
      error: errors.confirmPassword,
    },
  ];

  const newpassword = watch("two");

  return (
    <div>
      <h1>Register</h1>
      <form onSubmit={handleSubmit(onSubmit)} className={style.form}>
        {inputs.map((input) => {
          return <FormInput key={input.id} {...input} />;
        })}
        <p>
          <button type="submit">Submit</button>
        </p>
      </form>
    </div>
  );
};

export default RegisterForm;
