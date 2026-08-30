import React from 'react'
import { Eye } from "lucide-react";
import { EyeOff } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import "../styles/register.scss"
import { useForm } from "react-hook-form";
import { useAuth } from "../hook/useAuth";
import { useSelector, useDispatch } from "react-redux";
import { setError } from "../auth.slice";
import { Navigate } from 'react-router';



const Register = () => {

  const user = useSelector((state) => state.auth.user)
  const loading = useSelector((state)=>state.auth.loading)

  const [eye, seteye] = useState(false);

  const { handleregister } = useAuth();
  
   const {
      register,
      handleSubmit,
      formState: { errors },
      reset
  } = useForm();

  
  const submitdata = async (data) => {
    await handleregister(data);
  }
  
  const error = useSelector((state) => state.auth.error)

  if (user && !loading) {
    return <Navigate to="/" replace/>
  }

  return (
    <div className="register-container">
      <h1>Seekr</h1>
      <h2>Join the Future</h2>
      <h3>create an account to unlock advanced AI insights</h3>
      <div className="form-container">
        {error && <span className="error">{error}</span>}
        <form onSubmit={handleSubmit(submitdata)}>
          <label>Username</label>
          <input
            {...register("username", { required: true, maxLength: 8 })}
            type="text"
            placeholder="enter your name"
          />
          <label htmlFor="">Email address</label>
          <input
            {...register("email", { required: true })}
            type="text"
            placeholder="enter your email"
          />
          <label htmlFor="">Password</label>
          <div className="password">
            <input
              {...register("password", {
                required: true,
                pattern: /^[A-Za-z]+$/i,
              })}
              type={eye ? "text" : "password"}
              placeholder="enter your password"
            />
            <button
              onClick={(e) => {
                e.preventDefault();
                seteye(!eye);
              }}
              id="eye"
            >
              {eye ? <Eye /> : <EyeOff />}
            </button>
          </div>
          <button className="butt">Sign Up</button>
          <p>
            Don't have an account?{" "}
            <Link className="link" to="/login">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register