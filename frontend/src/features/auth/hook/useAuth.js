import { useDispatch,useSelector } from "react-redux";
import { setError, setLoading, setUser } from "../auth.slice";
import { register, login, getme } from '../services/auth.api'



export default function useAuth() {
    const dispatch = useDispatch();
    
    async function handleRegister({ username, email, password }) {
        try {
            dispatch(setLoading(true))
            const data = await register({username,email,password})
        } catch(error) {
            dispatch(setError(error.response?.data?.message ??"Registration failed"))
        }
        finally {
            dispatch(setLoading(false))
        }
    }

    async function handleLogin({ email, password }) {
        try {
            dispatch(setLoading(true))
            const data = await login({ email, password })
            dispatch(setUser(data.user))
        } catch (error) {
            dispatch(setError(error.response?.data?.message ?? "login failed"))
        }
        finally {
            dispatch(setLoading(false))
        }
    }

    async function handlegetMe() {
        try {
          dispatch(setLoading(true));
          const data = await getme();
          dispatch(setUser(data.user));
        } catch (error) {
          dispatch(setError(error.response?.data?.message ?? "session not fetched"));
        } finally {
          dispatch(setLoading(false));
        }
    }

    return {
        handleLogin,
        handleRegister,
        handlegetMe
    }
}