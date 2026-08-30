import Loader from "./Loader.jsx"
import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router'

const Protected = ({children}) => {
    const loading = useSelector((state) => state.auth.loading)
    const user = useSelector((state) => state.auth.user)
    
    if (loading) {
        return <Loader fullScreen color="#2DD4BF" />;
            
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }


  return children
}

export default Protected