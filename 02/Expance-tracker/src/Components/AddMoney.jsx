import { useDispatch, useSelector } from 'react-redux';
import { UpdateTotalBalance } from '../store/actions/UsersActions';
import { useState } from 'react';
import { nanoid } from 'nanoid';

const AddMoney = () => {
    const [showAddModal, setShowAddModal] = useState(false);
    const dispatch = useDispatch()
    const [amount, setAmount] = useState('');
    const users = useSelector((state) => state.users.users)


    const closeModal = () => {
        setShowAddModal(false);
        setAmount('');
    };

    const handleAddMoney = async (e) => {
        e.preventDefault();

        const money = Number(amount);
        const currentBalance = Number(users?.TotalBalance || 0);

        if (!money || money <= 0 || !users?.id) return;

        const total = currentBalance + money;

        const newTransaction = {
            id: nanoid(),
            title: "Money Added",
            category: "Income",
            amount: money,
            type: "income",
            date: new Date().toISOString().split("T")[0],
            name: "Added Money"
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
            closeModal();
        }
    };
    return (
        <div>

            <button
                type="button"
                onClick={() => setShowAddModal(true)}
                title="Add Money"
                aria-label="Add Money"
                className="mt-5 w-11 h-11 rounded-xl bg-black text-white flex items-center justify-center hover:bg-gray-800 transition cursor-pointer"
            >
                <span className="block text-3xl font-light leading-none -mt-1">
                    +
                </span>
            </button>




            {showAddModal && (
                <div
                    onClick={closeModal}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
                >
                    <form
                        onClick={(e) => e.stopPropagation()}
                        onSubmit={handleAddMoney}
                        className="w-full max-w-sm bg-[#17212f] text-white rounded-2xl p-6 shadow-2xl"
                    >

                        {/* Header */}
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-semibold">
                                Add Money
                            </h2>

                            <button
                                type="button"
                                onClick={closeModal}
                                className="text-gray-400 hover:text-white text-xl"
                            >
                                <i className="ri-close-line"></i>
                            </button>
                        </div>

                        {/* Amount Input */}
                        <label className="text-sm text-gray-400">
                            Enter Amount
                        </label>

                        <div className="flex items-center gap-2 mt-2 bg-[#263446] rounded-xl px-4">
                            <span className="text-xl">₹</span>

                            <input
                                type="number"
                                min="0.01"
                                step="0.01"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                placeholder="0.00"
                                required
                                autoFocus
                                className="w-full bg-transparent py-4 outline-none text-xl"
                            />
                        </div>

                        {/* Buttons */}
                        <div className="flex gap-3 mt-6">
                            <button
                                type="button"
                                onClick={closeModal}
                                className="flex-1 py-3 rounded-xl bg-[#263446] hover:bg-[#34465d] transition text-sm font-medium"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="flex-1 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 font-medium transition text-sm"
                            >
                                Confirm
                            </button>
                        </div>

                    </form>
                </div>
            )}
        </div>
    )
}

export default AddMoney