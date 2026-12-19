import { createSlice } from "@reduxjs/toolkit"


const initialState = {
    users: null,
}

const UsersSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        LoadUser: (state, action) => {
            state.users = action.payload
        },
        Logout: (state) => {
            state.users = {};
        }
    }
})

export const { LoadUser, Logout } = UsersSlice.actions;
export default UsersSlice.reducer;
