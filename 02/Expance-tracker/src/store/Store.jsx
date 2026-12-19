import { configureStore } from '@reduxjs/toolkit'
import UsersSlice from './reducer/UsersSlice'

export const store = configureStore({
  reducer: {
    users: UsersSlice,
  }
})