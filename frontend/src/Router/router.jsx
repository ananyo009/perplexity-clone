import { createBrowserRouter } from "react-router"
import Register from "../features/auth/pages/Register"
import Login from "../features/auth/pages/Login"
import Dashboard from "../features/dashboard/pages/Dashboard"
import Protected from "../features/components/pages/Protected"

export const router = createBrowserRouter([
    {
        path: "/login",
        element:<Login/>
    }, {
        path: "/register",
        element:<Register/>
    }, {
        path:"/",
        element:
             <Protected> 
                 <Dashboard />
             </Protected>
    }
   
])