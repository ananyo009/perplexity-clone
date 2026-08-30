import { useDispatch } from "react-redux";
import { register, login, getme } from "../services/auth.api"
import { setUser, setError, setLoading } from "../auth.slice";


export const useAuth = () => {
    const dispatch = useDispatch();

    async function handleregister({ username, email, password }) {
        try {
            dispatch(setLoading(true))
            const response = await register({ username, email, password })
        } catch (err) {
            dispatch(setError(err.response?.data?.message || "registration failed"))
        } finally {
            dispatch(setLoading(false));
        }
    }

    async function handlelogin({ email, password }) {
        try {
            dispatch(setLoading(true))
            const response = await login({ email, password });
            dispatch(setUser(response.user))
        } catch (err) {
            throw err
        } finally {
            dispatch(setLoading(false))
        }
    }

    async function handlegetme() {
        try {
            dispatch(setLoading(true));
            const response = await getme();
            dispatch(setUser(response.user));
        } catch (err) {
            dispatch(setError(err.response?.data?.message || "login failed"));
        } finally {
            dispatch(setLoading(false));
        }
    }


    return {
        handlegetme,handlelogin,handleregister
    }
}

