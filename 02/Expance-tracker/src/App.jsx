import React, { useEffect } from 'react'
import MainRoutes from './Routes/MainRoutes'
import Nav from "./Components/Nav";
import { useDispatch } from 'react-redux';
import { UserDetail } from './store/actions/UsersActions';

const App = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(UserDetail())
  }, [])

  return (
    <div className="bg-black text-white h-screen w-screen overflow-x-hidden overflow-y-auto scrollbar-width:none [&::-webkit-scrollbar]:hidden">
      <Nav />
      <MainRoutes />
    </div>
  )
}

export default App