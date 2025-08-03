import React from 'react'

import { useForm } from "react-hook-form";
import { toast } from 'react-toastify';

const Register = ({
  setToggle,
  setUsersData,
  usersData,
  setRegisteredUser,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const handleRegisterForm = (data) => {
      setUsersData([...usersData, data]);
      setRegisteredUser(data);
    toast.success("User Register");
    reset();
  };
  return (
    <div className="w-1/2 h-screen flex flex-col gap-3 items-center justify-center">
      <h1 className="text-3xl font-bold">Register</h1>
      <form
        onSubmit={handleSubmit(handleRegisterForm)}
        className="flex flex-col gap-2 "
      >
        <input
          {...register("username", { required: true })}
          type="text"
          placeholder="User Name"
        />
        {errors?.username && (
          <p className="text-red-500">Username is required</p>
        )}
        <input
          {...register("email", { required: true })}
          type="email"
          placeholder="Email"
        />
        {errors?.email && <p className="text-red-500">Email is required</p>}
        <input
          {...register("mobile", { required: true }, { minlength: 10 })}
          type="number"
          placeholder="Mobile"
        />
        {errors?.mobile && <p className="text-red-500">Mobile is required</p>}
        {errors?.type?.mobile?.minlength && (
          <p className="text-red-500">Mobile number must be 10 digit</p>
        )}
        <input
          {...register("password", { required: true })}
          type="password"
          placeholder="Password"
        />
        {errors?.password && (
          <p className="text-red-500">Password is required</p>
        )}
        <input
          className="bg-blue-500 text-white"
          type="submit"
          value={"Register"}
        />
      </form>
      <p>
        Already Have an Account{" "}
        <span
          onClick={() => {
            setToggle((prev) => !prev);
          }}
          className="text-blue-500"
        >
          Login here
        </span>
      </p>
    </div>
  );
};

export default Register