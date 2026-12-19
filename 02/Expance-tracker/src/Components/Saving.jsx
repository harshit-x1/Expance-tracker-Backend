import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { UpdateTotalBalance } from "../store/actions/UsersActions";

const Saving = () => {
    const dispatch = useDispatch();
    const users = useSelector((state) => state.users.users);

    const savedAmount = Number(users?.savings?.totalSaved || 0);
    const targetAmount = Number(users?.savings?.monthlyTarget || 20000);
    const balance = Number(users?.TotalBalance || 0);

    const [modal, setModal] = useState("");
    const [amount, setAmount] = useState("");
    const [target, setTarget] = useState(targetAmount);
    const [loading, setLoading] = useState(false);

    const percentage = targetAmount > 0
        ? (savedAmount / targetAmount) * 100
        : 0;

    const remaining = Math.max(targetAmount - savedAmount, 0);

    // Add Savings
    const handleAddSavings = async (e) => {
        e.preventDefault();

        const money = Number(amount);

        if (!money || money <= 0) return;

        if (money > balance) {
            alert("Insufficient Balance!");
            return;
        }

        setLoading(true);

        const success = await dispatch(
            UpdateTotalBalance(users.id, {
                TotalBalance: balance - money,
                savings: {
                    totalSaved: savedAmount + money,
                    monthlyTarget: targetAmount
                }
            })
        );

        setLoading(false);

        if (success) {
            setAmount("");
            setModal("");
        }
    };

    // Update Target
    const handleUpdateTarget = async (e) => {
        e.preventDefault();

        const newTarget = Number(target);

        if (!newTarget || newTarget <= 0) return;

        setLoading(true);

        const success = await dispatch(
            UpdateTotalBalance(users.id, {
                savings: {
                    totalSaved: savedAmount,
                    monthlyTarget: newTarget
                }
            })
        );

        setLoading(false);

        if (success) {
            setModal("");
        }
    };

    return (
        <div className="h-full rounded-2xl border border-white/5 bg-[#171717] p-5 text-white md:p-6">

            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-semibold">Savings</h2>
                    <p className="mt-1 text-xs text-gray-500">
                        Track your savings goals
                    </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
                    <i className="ri-safe-2-line text-xl"></i>
                </div>
            </div>

            {/* Amount */}
            <div className="mt-7">
                <p className="text-sm text-gray-400">Total Savings</p>

                <h3 className="mt-2 text-3xl font-semibold">
                    ₹{savedAmount.toLocaleString("en-IN")}
                </h3>

                <p className="mt-2 text-xs text-gray-500">
                    Available Balance: ₹{balance.toLocaleString("en-IN")}
                </p>
            </div>

            {/* Progress */}
            <div className="mt-8">
                <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm text-gray-400">
                        Monthly Target
                    </span>

                    <span className="text-sm font-semibold text-emerald-400">
                        {Math.round(percentage)}%
                    </span>
                </div>

                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#303030]">
                    <div
                        className="h-full rounded-full bg-emerald-400 transition-all duration-500"
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                </div>

                <div className="mt-3 flex justify-between text-xs text-gray-500">
                    <span>₹{savedAmount.toLocaleString("en-IN")} saved</span>
                    <span>₹{targetAmount.toLocaleString("en-IN")}</span>
                </div>
            </div>

            {/* Remaining */}
            <div className="mt-7 rounded-xl border border-emerald-400/10 bg-emerald-400/[0.06] p-4">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
                        <i className="ri-flag-line text-xl"></i>
                    </div>

                    <div>
                        <p className="text-sm font-medium">
                            {remaining === 0 ? "Target Completed!" : "Keep Saving!"}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                            {remaining === 0
                                ? "You have reached your monthly target."
                                : `₹${remaining.toLocaleString("en-IN")} left to reach your target.`}
                        </p>
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                    onClick={() => setModal("add")}
                    className="rounded-xl bg-emerald-400 px-4 py-3 text-sm font-semibold text-black transition hover:bg-emerald-300"
                >
                    <i className="ri-add-line mr-1"></i>
                    Add Savings
                </button>

                <button
                    onClick={() => {
                        setTarget(targetAmount);
                        setModal("target");
                    }}
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-gray-300 transition hover:bg-white/10"
                >
                    <i className="ri-edit-line mr-1"></i>
                    Edit Target
                </button>
            </div>

            {/* Modal */}
            {modal && (
                <div
                    onClick={() => !loading && setModal("")}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#1b1b1b] p-6"
                    >
                        <h3 className="text-xl font-semibold">
                            {modal === "add" ? "Add Savings" : "Update Target"}
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            {modal === "add"
                                ? "Enter the amount you want to move into savings."
                                : "Set your monthly savings goal."}
                        </p>

                        <form
                            onSubmit={
                                modal === "add"
                                    ? handleAddSavings
                                    : handleUpdateTarget
                            }
                        >
                            <label className="mb-2 mt-6 block text-sm text-gray-400">
                                {modal === "add" ? "Amount (₹)" : "Monthly Target (₹)"}
                            </label>

                            <input
                                type="number"
                                min="1"
                                value={modal === "add" ? amount : target}
                                onChange={(e) =>
                                    modal === "add"
                                        ? setAmount(e.target.value)
                                        : setTarget(e.target.value)
                                }
                                placeholder="Enter amount"
                                required
                                className="w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3 text-white outline-none focus:border-emerald-400"
                            />

                            {modal === "add" && (
                                <p className="mt-2 text-xs text-gray-500">
                                    Available balance: ₹{balance.toLocaleString("en-IN")}
                                </p>
                            )}

                            <div className="mt-6 flex gap-3">
                                <button
                                    type="button"
                                    disabled={loading}
                                    onClick={() => setModal("")}
                                    className="flex-1 rounded-xl border border-white/10 py-3 text-sm text-gray-300 hover:bg-white/5"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex-1 rounded-xl bg-emerald-400 py-3 text-sm font-semibold text-black hover:bg-emerald-300 disabled:opacity-50"
                                >
                                    {loading ? "Saving..." : "Confirm"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </div>
    );
};

export default Saving;