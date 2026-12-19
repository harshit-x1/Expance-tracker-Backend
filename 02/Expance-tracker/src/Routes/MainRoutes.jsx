import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Profile from '../pages/Profile'
import Dashboard from '../pages/Dashboard'
import Setting from '../Components/Setting'
import AllTransactions from './../pages/AllTransition';

const MainRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/setting" element={<Setting />} />
            <Route path="/alltransactions" element={<AllTransactions />} />
        </Routes>
    )
}

export default MainRoutes