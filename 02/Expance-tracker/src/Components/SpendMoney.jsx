
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { UpdateTotalBalance } from '../store/actions/UsersActions';
import { nanoid } from 'nanoid';

const SpendMoney = () => {
    const dispatch = useDispatch();

    const [showminModal, setShowminModal] = useState(false);
    const [expenseAmount, setExpenseAmount] = useState('');
    const [spentOn, setSpentOn] = useState('');

    const users = useSelector((state) => state.users.users);

    // Close Modal
    const closeExpenseModal = () => {
        setShowminModal(false);
        setExpenseAmount('');
        setSpentOn('');
    };

    // Handle Expense
    const handleExpense = async (e) => {
        e.preventDefault();

        const expense = Number(expenseAmount);
        const currentBalance = Number(users?.TotalBalance || 0);

        if (!expense || expense <= 0 || !spentOn || !users?.id) return;

        if (expense > currentBalance) {
            alert("Insufficient Balance!");
            return;
        }

        const total = currentBalance - expense;

        const newTransaction = {
            id: nanoid(),
            title: spentOn,
            category: "spend",
            amount: expense,
            type: "expense",
            date: new Date().toISOString().split("T")[0],
            name: spentOn
        };

        const success = await dispatch(
            UpdateTotalBalance(users.id, {
                TotalBalance: total,
                transactions: [
                    ...(users.transactions || []),
                    newTransaction
                ]
            })
        );

        if (success) {
            closeExpenseModal();
        }
    };

    return (
        <div>
            {/* Minus Balance Button */}
            <button
                type="button"
                onClick={() => setShowminModal(true)}
                title="Minus Balance"
                aria-label="Minus Balance"
                className="mt-5 w-11 h-11 rounded-xl bg-red-600 text-white flex items-center justify-center hover:bg-red-700 transition cursor-pointer"
            >
                <span className="block text-3xl font-light leading-none -mt-1">
                    −
                </span>
            </button>

            {/* Expense Modal */}
            {showminModal && (
                <div
                    onClick={closeExpenseModal}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
                >
                    <form
                        onClick={(e) => e.stopPropagation()}
                        onSubmit={handleExpense}
                        className="w-full max-w-sm bg-[#17212f] text-white rounded-2xl p-6 shadow-2xl"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-semibold">
                                Add Expense
                            </h2>

                            <button
                                type="button"
                                onClick={closeExpenseModal}
                                className="text-gray-400 hover:text-white text-xl"
                            >
                                <i className="ri-close-line"></i>
                            </button>
                        </div>

                        {/* Amount */}
                        <label className="text-sm text-gray-400">
                            How much did you spend?
                        </label>

                        <div className="flex items-center gap-2 mt-2 bg-[#263446] rounded-xl px-4">
                            <span className="text-xl">₹</span>

                            <input
                                type="number"
                                min="0.01"
                                step="0.01"
                                max={users?.TotalBalance || undefined}
                                value={expenseAmount}
                                onChange={(e) => setExpenseAmount(e.target.value)}
                                placeholder="0.00"
                                required
                                className="w-full bg-transparent py-4 outline-none text-xl"
                            />
                        </div>

                        {/* Category */}
                        <label className="block text-sm text-gray-400 mt-5">
                            What did you spend on?
                        </label>

                        <select
                            value={spentOn}
                            onChange={(e) => setSpentOn(e.target.value)}
                            required
                            className="w-full mt-2 bg-[#263446] text-white rounded-xl px-4 py-4 outline-none focus:ring-2 focus:ring-red-500"
                        >
                            <option value="" disabled>
                                Select Category
                            </option>

                            <option value="Food">Food</option>
                            <option value="Shopping">Shopping</option>
                            <option value="Travel">Travel</option>
                            <option value="Clothe">Clothe</option>
                            <option value="Other">Other</option>
                        </select>

                        {/* Buttons */}
                        <div className="flex gap-3 mt-6">
                            <button
                                type="button"
                                onClick={closeExpenseModal}
                                className="flex-1 py-3 rounded-xl bg-[#263446] hover:bg-[#34465d] transition text-sm font-medium"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="flex-1 py-3 rounded-xl bg-red-500 hover:bg-red-600 font-medium transition text-sm"
                            >
                                Confirm
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
};

export default SpendMoney;
