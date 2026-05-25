import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router'
import { Navigate } from "react-router"
import { useSelector } from 'react-redux'

const Register = () => {
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  const { user, loading } = useSelector((state) => state.auth);

  function handleSubmit(e) {
    e.preventDefault();

    const payload = {
      email,
      password,
    };

    console.log(payload);
  }

  if(user && !loading){
    return <Navigate to="/" replace />
  }


  return (
    <div className="h-screen width-screen flex justify-center items-center bg-linear-to-br from-black to-blue-900 p-5">
      <form
        className="flex flex-col gap-5 justify-center bg-blue-900 px-15 py-20 rounded-md shadow-xl/20 max-sm:mx-8 max-sm:h-100 "
        action=""
        onSubmit={handleSubmit}
      >
        <h1 className="text-3xl font-semibold ">Register</h1>
        <input
          className="h-10 bg-white w-3xs px-5 py-2 rounded-md border-none outline-none"
          type="text"
          name=""
          placeholder="enter your username"
          onInput={(e) => {
            setemail(e.target.value);
          }}
        />

        <input
          className="h-10 bg-white w-3xs px-5 py-2 rounded-md border-none outline-none"
          type="email"
          name=""
          placeholder="enter your email"
          onInput={(e) => {
            setemail(e.target.value);
          }}
        />
        <input
          className="h-10 bg-white w-3xs px-5 py-2 rounded-md border-none outline-none"
          type="password"
          name=""
          id=""
          placeholder="enter your password"
          onInput={(e) => {
            setpassword(e.target.value);
          }}
        />
        <button
          className="bg-black text-white py-2 rounded-sm active:scale-95 cursor-pointer"
          type="submit"
        >
          Register
        </button>
        <p className="text-center text-gray-300">
          Already have an accouont?
          <Link
            to="/login"
            className="text-black no-underline hover:underline"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Register