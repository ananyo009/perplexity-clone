import axios from 'axios';


const api = axios.create({
    baseURL: "http://localhost:3000/auth/user",
    withCredentials:true
});

export const register = async ({ username, email, password })=>{
    try {
        const response = await api.post("/register", { username, email, password })
        console.log(response);
        return response.data;
    } catch (err) {
        throw err;
    }
}

export const login = async ({ email, password })=>{
    try {
        const response = await api.post("/login", { email, password })
        console.log(response);
        return response.data;
    }
    catch (err) {
        throw err;
    }
}

export const getme = async () => {
    try {
        const response = await api.get("/get-me");
        console.log(response);
        return response .data
    } catch (err) {
        throw err;
    }
}

export const logout = async () => {
    try {
        const response = await api.get("/logout");
        return response.data
    } catch (err) {
        throw err;
    }
}