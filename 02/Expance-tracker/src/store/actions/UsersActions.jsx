import axios from '../../api/Axios'
import { LoadUser, Logout } from '../reducer/UsersSlice'

export const LoginUser = (users) => async (dispatch, getState) => {
    try {

        const res = await axios.get(`/users?email=${encodeURIComponent(users.email)}`);

        const loggedUser = res.data.find(
            (item) => String(item.password) === String(users.password)
        );

        if (loggedUser) {
            localStorage.setItem("user", JSON.stringify(loggedUser));
            dispatch(LoadUser(loggedUser));
            return true
        } else {
            console.log("Invalid Email or Password");
        }

    } catch (error) {
        console.log(error);
    }
}

export const RegisterUser = (users) => async (dispatch, getState) => {
    try {
        const res = await axios.post("/users", users)
    } catch (error) {
        console.log("error")
    }
}

export const LogOutUser = (users) => async (dispatch, getState) => {
    try {
        localStorage.removeItem('user')
        dispatch(Logout())
        dispatch(LoadUser())
    } catch (error) {
        console.log("error")
    }
}

export const UserDetail = (user) => async (dispatch, getState) => {
    try {
        const users = JSON.parse(localStorage.getItem("user"))
        if (users) dispatch(LoadUser(users))
        else console.log('user not login');

    } catch (error) {
        console.log(error);
    }

}

export const UpdateUsers = (id, user) => async (dispatch, getState) => {
    try {
        const res = await axios.patch("/users/" + id, user)
        localStorage.setItem("user", JSON.stringify(res.data));
        dispatch(LoadUser(res.data))
        return true
    } catch (error) {
        console.log(error);
    }

}

export const UpdateTotalBalance = (id, user) => async (dispatch, getState) => {
    try {
        const res = await axios.patch(`/users/` + id, user)
        localStorage.setItem("user", JSON.stringify(res.data));
        dispatch(LoadUser(res.data))
        return true
    } catch (error) {
        console.log(error);
    }

}

export const DeleteUser = (id) => async (dispatch, getState) => {
    try {
        await axios.delete("/users/" + id);
        dispatch(LogOutUser())

    } catch (error) {
        console.log("error")
    }
}
export const DeleteTransactions = (id) => async (dispatch, getState) => {
    try {
        const res = await axios.patch("/users/" + id, {
            transactions: []
        });
        localStorage.setItem("user", JSON.stringify(res.data));
        dispatch(LoadUser(res.data))

    } catch (error) {
        console.log("error")
    }
}
export const DeleteBalance = (id) => async (dispatch, getState) => {
    try {
        const res = await axios.patch("/users/" + id, {
            TotalBalance: null
        });
        localStorage.setItem("user", JSON.stringify(res.data));
        dispatch(LoadUser(res.data))

    } catch (error) {
        console.log("error")
    }
}

export const DeleteSaving = (id) => async (dispatch, getState) => {
    try {
        const res = await axios.patch("/users/" + id, {
            savings: null
        });
        localStorage.setItem("user", JSON.stringify(res.data));
        dispatch(LoadUser(res.data))

    } catch (error) {
        console.log("error")
    }
}