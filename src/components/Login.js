import React, { useState } from 'react'
import Header from './Header';

const Login = () => {
  const [isSignInForm,setIsSignInForm]=useState(true)

  const toggleForm=()=>{

    setIsSignInForm(!isSignInForm);
  }
  return (
    <div>
      <Header />
      <div className="absolute">
        <img
          src="https://assets.nflxext.com/ffe/siteui/vlv3/6fd9d446-cd78-453a-8c9c-417ed3e00422/web/AE-en-20251117-TRIFECTA-perspective_f77699c8-4792-4132-9265-15fa81c673f0_large.jpg"
          alt="bg"
        />
      </div>
      <form className=" bg-black absolute p-12 w-3/12 my-36 mx-auto left-0 right-0 text-white font-bold  rounded-lg bg-opacity-70">
        <h2 className="font-bold text-3xl py-4 ">
          {isSignInForm ? "SignIN" : "SignUp"}
        </h2>
       {!isSignInForm && <input
          type="text"
          placeholder="Name"
          className="p-4 my-4 w-full bg-black bg-opacity-70 border-white"

        />}
        <input
          type="text"
          placeholder="Email"
          className="p-4 my-4 w-full bg-black bg-opacity-70 border-white"
        />
        <input
          type="password"
          placeholder="Password"
          className="p-4 my-4 w-full bg-black bg-opacity-70"
        />
        <button type="submit" className="p-4 my-6 bg-red-600 w-full rounded-lg">
          {isSignInForm ? "SignIN" : "SignUp"}
        </button>
        <p className="py-4" onClick={toggleForm}>
          {isSignInForm
            ? "Welcome again,Please Sign In"
            : "New to Netflix ? Sign Up Now"}
        </p>
      </form>
    </div>
  );
}

export default Login
