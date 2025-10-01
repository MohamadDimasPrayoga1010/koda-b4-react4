import React from 'react'
import Input from '../component/Input';

/**
 * 
 * @returns 
 */

const Login = () => {
  return (
    <main className="h-screen flex justify-center items-center">
      <section className="w-[400px] h-[400px] bg-white rounded-xl shadow-xl p-5">
        <div>
          <h1 className="text-3xl font-medium">Welcome Back</h1>
          <h3 className="text-xl text-gray-500">
            Welcome back! Please enter your detail
          </h3>
        </div>
        <div className="mt-4">
          <form className="flex flex-col gap-3">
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
                name="email"
                placeholder="Please enter your email"
                autocomplete="off"
              />
            </div>
            <div className="">
              <label
                htmlFor="password"
                className="font-bold text-lg cursor-pointer"
              >
                Email
              </label>
              <Input
                type="password"
                id="password"
                name="pasword"
                placeholder="Password"
              />
            </div>
            <div>
              <button type='submit' className="mt-5 w-full bg-black text-white py-3 px-4 rounded-xl cursor-pointer">
                Login
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Login
