import React from 'react'
import { Eye } from "lucide-react"
import { EyeOff } from 'lucide-react'
import { useState } from 'react'
import "../styles/auth.scss"
import { Link , useNavigate} from "react-router"
import { useForm } from "react-hook-form";
import { useAuth } from '../hook/useAuth'
import { useSelector, useDispatch } from 'react-redux'
import { setError } from '../auth.slice'
import { Navigate } from 'react-router'



const Login = () => {
  const [eye, seteye] = useState(false);

  const user = useSelector((state) => state.auth.user)
  const loading = useSelector((state)=>state.auth.loading)
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const { handlelogin } = useAuth();

  const navigate = useNavigate();
  const dispatch = useDispatch();

  

  const submitdata = async (data) => {
    try {
      await handlelogin(data);
      reset();
      navigate("/");
    } catch (err) {
       dispatch(setError(err.response?.data?.message || "login failed"));
    }
  }

  const error = useSelector((state) => state.auth.error);

  if (user && !loading) {
    return <Navigate to="/" replace/>
  }


  return (
    <div className="login-container">
      <h1>Seekr</h1>
      <div className="form-container">
        <h2>Welcome Back</h2>
        {error && <span className="error">{error}</span>}
        <form onSubmit={handleSubmit(submitdata)}>
          <label htmlFor="">Email address</label>
          <input type="text" placeholder="enter your email" {
            ...register("email",{required:true})
          } />
          <label htmlFor="">Password</label>
          <div className="password">
            <input
              type={eye ? "text" : "password"}
              placeholder="enter your password"
              {...register("password",{required:true})}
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
          <button className="butt">Sign in</button>
          <p>
            Don't have an account?{" "}
            <Link className="link" to="/register">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login