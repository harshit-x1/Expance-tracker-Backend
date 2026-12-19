import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { LogOutUser, UpdateUsers } from '../store/actions/UsersActions';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
    const { register, reset, handleSubmit } = useForm();


    const dispatch = useDispatch();
    const nevigate = useNavigate()
    const users = useSelector((state) => state.users.users)

    const [isEdit, setIsEdit] = useState(false);

    useEffect(() => {
        if (users?.id) {
            reset({
                username: users.username || '',
                email: users.email || '',
                password: users.password || '',
                currency: users.currency || 'INR (₹)',
            })
        }
    }, [users, reset])

    const logouthandler = () => {
        dispatch(LogOutUser())
        nevigate('/login')
        
    }

    const Edithandler = (e) => {
        setIsEdit(false)
        dispatch(UpdateUsers(users?.id, e))
    };

    return (
        <div className="w-full min-h-full p-4 md:p-8 text-white">

            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold">My Profile</h1>
                <p className="text-gray-400 mt-1">
                    Manage your account and personal information.
                </p>
            </div>

            {/* Profile Card */}
            <div className="bg-[#172033] border border-gray-700 rounded-2xl p-6 mb-6">

                <div className="flex flex-col sm:flex-row items-center gap-5">

                    <div className="w-24 h-24 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center text-3xl font-bold text-emerald-400">
                        {users?.username?.slice(0, 1)}
                    </div>

                    <div className="text-center sm:text-left">
                        <h2 className="text-2xl font-semibold">
                            {users?.username}
                        </h2>

                        <p className="text-gray-400 mt-1">
                            {users?.email}
                        </p>

                        <span className="inline-block mt-3 px-3 py-1 rounded-full text-xs bg-emerald-500/10 text-emerald-400">
                            Personal Account
                        </span>
                    </div>

                    <button
                        onClick={logouthandler}
                        className="sm:ml-auto mt-3 sm:mt-0 px-5 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500 hover:text-white font-medium transition-all cursor-pointer"
                    >
                        <i className="ri-logout-box-r-line mr-2"></i>
                        Log Out
                    </button>

                </div>
            </div>

            {/* Personal Information */}
            <form
                onSubmit={handleSubmit(Edithandler)}
                className="bg-[#172033] border border-gray-700 rounded-2xl p-6 mb-5 md:p-8 mt-6 "
            >
                <div className="mb-7">
                    <h2 className="text-xl font-semibold text-white">
                        Edit Personal Information
                    </h2>
                    <p className="text-sm text-gray-400 mt-1">
                        Update your account details and preferences.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* Username */}
                    <div>
                        <label className="block text-sm text-gray-400 mb-2">
                            Username
                        </label>
                        <input
                            {...register('username')}
                            type="text"
                            placeholder="Enter your username"
                            className="w-full p-3 rounded-xl bg-[#0F172A] border border-gray-700 text-white outline-none focus:border-emerald-500 transition"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm text-gray-400 mb-2">
                            Email Address
                        </label>
                        <input
                            {...register('email')}
                            type="email"
                            placeholder="Enter your email"
                            className="w-full p-3 rounded-xl bg-[#0F172A] border border-gray-700 text-white outline-none focus:border-emerald-500 transition"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm text-gray-400 mb-2">
                            New Password
                        </label>
                        <input
                            {...register('password')}
                            type="password"
                            placeholder="Enter new password"
                            className="w-full p-3 rounded-xl bg-[#0F172A] border border-gray-700 text-white outline-none focus:border-emerald-500 transition"
                        />
                    </div>

                    {/* Currency */}
                   

                </div>

                <div className="flex justify-end gap-3 mt-8">
                    <button
                        type="button"
                        onClick={() => {
                            reset();
                            setIsEdit(false);
                        }}
                        className="px-5 py-3 rounded-xl border border-gray-700 text-gray-300 hover:bg-gray-700 transition cursor-pointer"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-semibold transition cursor-pointer"
                    >
                        Save Changes
                    </button>
                </div>
            </form>

            {/* Account Information */}
            <div className="bg-[#172033] border border-gray-700 rounded-2xl p-6">

                <h2 className="text-xl font-semibold mb-5">
                    Account Information
                </h2>

                <div className="flex justify-between items-center py-4 border-b border-gray-700">
                    <span className="text-gray-400">Account Type</span>
                    <span>Personal</span>
                </div>

                <div className="flex justify-between items-center py-4">
                    <span className="text-gray-400">Account Status</span>
                    <span className="text-emerald-400">Active</span>
                </div>

            </div>

        </div>
    );
};

export default Profile;