

import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router-dom'

const ProtectedUserRoute = () => {
    const {user, isAuthenticate} = useSelector((store)=>store.User)
    if(!isAuthenticate){
        return <Navigate to="/" replace />;
    }
    return <Outlet />;
 
}

export default ProtectedUserRoute
