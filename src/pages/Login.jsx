import React, { useState } from "react";
import Input from "../component/Input";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

/**
 * Type definition untuk data form login
 * @typedef {Object} LoginFormData
 * @property {string} email - Email user
 * @property {string} password - Password user
 */

const schema = yup.object().shape({
  email: yup.string().email("Format email salah").required("Email wajib diisi"),
  password: yup
    .string()
    .min(8, "Password minimal 8 karakter")
    .required("Password wajib diisi"),
});

const Login = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const [loginError, setLoginError] = useState("");
  const [success, setSuccess] = useState("");

  const submitData = ({ email, password }) => {
    if (email === "yoga@gmail.com" && password === "12345678") {
      setLoginError("");
      setSuccess("Login berhasil");
      reset();
    } else {
      setSuccess("");
      setLoginError("Email atau password salah bang");
    }
  };

  return (
    <main className="h-screen flex justify-center items-center">
      <section className="w-[400px] h-[450px] bg-white rounded-xl shadow-xl p-5">
        <div>
          <h1 className="text-3xl font-medium">Welcome Back</h1>
          <h3 className="text-xl text-gray-500">
            Welcome back! Please enter your detail
          </h3>
        </div>
        <div className="mt-4">
          <form
            className="flex flex-col gap-3"
            onSubmit={handleSubmit(submitData)}
          >
            <div className="w-full">
              {loginError && (
                <p className="text-red-800 mt-3 w-full py-2 px-1 bg-red-400 text-center rounded">
                  {loginError}
                </p>
              )}
              {success && (
                <p className="text-green-800 mt-3 w-full py-3 px-3 bg-green-400 rounded text-center">
                  {success}
                </p>
              )}
            </div>
            <div className="py-2">
              <label
                htmlFor="email"
                className="font-bold text-lg cursor-pointer"
              >
                Email
              </label>
              <Input
                type="email"
                id="email"
                {...register("email")}
                placeholder="Please enter your email"
                autoComplete="off"
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="password"
                className="font-bold text-lg cursor-pointer"
              >
                Password
              </label>
              <Input
                type="password"
                id="password"
                {...register("password")}
                placeholder="Password"
              />
              {errors.password && (
                <p className="text-red-500 text-sm">
                  {errors.password.message}
                </p>
              )}
            </div>
            <div>
              <button
                type="submit"
                className="mt-5 w-full bg-black text-white py-3 px-4 rounded-xl cursor-pointer"
              >
                Login
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Login;
