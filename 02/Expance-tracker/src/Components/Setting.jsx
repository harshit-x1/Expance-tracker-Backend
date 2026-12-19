import { useState } from "react";
import {
    RiSettings4Line,
    RiWallet3Line,
    RiHistoryLine,
    RiDeleteBin7Line,
    RiArrowRightSLine,
    RiAlertLine,
    RiCloseLine,
    RiShieldCheckLine,
} from "@remixicon/react";
import { DeleteBalance, DeleteSaving, DeleteTransactions, DeleteUser } from "../store/actions/UsersActions";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

const Settings = () => {
    const [selectedAction, setSelectedAction] = useState(null);
    const nevigate = useNavigate()
    const dispatch = useDispatch()
    const users = useSelector((state) => state.users.users)

    const settingsOptions = [
        {
            id: "balance",
            title: "Reset Total Balance",
            description: "Your available balance will be reset to ₹0.",
            icon: RiWallet3Line,
            color: "text-orange-400",
            bg: "bg-orange-500/10",
            border: "hover:border-orange-500/30",
            warning: "Your current balance will be permanently set to ₹0.",
            button: "Reset Balance",
        },
        {
            id: "transactions",
            title: "Reset Transactions",
            description: "Clear all your income and expense records.",
            icon: RiHistoryLine,
            color: "text-yellow-400",
            bg: "bg-yellow-500/10",
            border: "hover:border-yellow-500/30",
            warning: "All your transaction history will be permanently deleted.",
            button: "Reset Transactions",
        },
        {
            id: "delete",
            title: "Delete Account",
            description: "Permanently delete your account and personal data.",
            icon: RiDeleteBin7Line,
            color: "text-red-400",
            bg: "bg-red-500/10",
            border: "hover:border-red-500/30",
            warning: "Your account and all associated data will be permanently deleted.",
            button: "Delete Account",
        },
        {
            id: "saving",
            title: "Reset Savings",
            description: "Clear your total savings and reset your savings progress.",
            icon: RiDeleteBin7Line,
            color: "text-red-400",
            bg: "bg-red-500/10",
            border: "hover:border-red-500/30",
            warning: "Your total savings will be permanently reset to ₹0. Your monthly savings target will remain unchanged.",
            button: "Reset Savings",
        }
    ];

    const handleConfirm = async () => {
        if (selectedAction?.id === "delete") {

            const success = await dispatch(DeleteUser(users.id));

            setSelectedAction(null);
            nevigate("/login");
            toast.error('Delete Acc Successfully')
        }
        
        if (selectedAction?.id === "transactions") {
            
            const success = await dispatch(DeleteTransactions(users.id));
            
            setSelectedAction(null);
            toast.error('Reset transition Successfully')
        }
        
        if (selectedAction?.id === "balance") {
            
            const success = await dispatch(DeleteBalance(users.id));
            toast.error('Reset balance Successfully')
            
            setSelectedAction(null);
        }
        if (selectedAction?.id === "saving") {
            
            const success = await dispatch(DeleteSaving(users.id));
            
            setSelectedAction(null);
            toast.error('Reset saving Successfully')
        }
    };

    return (
        <div className="min-h-screen w-full bg-[#000000] px-4 py-7 text-white sm:px-6 lg:px-8">

            <div className="mx-auto max-w-5xl">

           

                {/* Account Management */}
                <div className="mb-5">
                    <h2 className="text-lg font-semibold">
                        Account Management
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Control your balance, transactions and account.
                    </p>
                </div>

                {/* Settings Cards */}
                <div className="grid gap-4">

                    {settingsOptions.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <button
                                key={item.id}
                                onClick={() => setSelectedAction(item)}
                                className={`group flex w-full items-center gap-4 rounded-2xl border border-white/[0.07] bg-[#141414] p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1a1a1a] ${item.border}`}
                            >
                                {/* Icon */}
                                <div
                                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.bg}`}
                                >
                                    <Icon size={23} className={item.color} />
                                </div>

                                {/* Content */}
                                <div className="min-w-0 flex-1">
                                    <h3 className="font-semibold text-gray-100 transition-colors group-hover:text-white sm:text-base">
                                        {item.title}
                                    </h3>

                                    <p className="mt-1 text-xs leading-relaxed text-gray-500 sm:text-sm">
                                        {item.description}
                                    </p>
                                </div>

                                {/* Arrow */}
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/5 bg-white/0.03 transition-all group-hover:border-white/10 group-hover:bg-white/[0.07]">
                                    <RiArrowRightSLine
                                        size={20}
                                        className="text-gray-500 transition-transform group-hover:translate-x-0.5 group-hover:text-white"
                                    />
                                </div>
                            </button>
                        );
                    })}

                </div>

               

                {/* Security Note */}
                <div className="mt-5 flex items-center gap-2 text-xs text-gray-600">
                    <RiShieldCheckLine size={16} />
                    <span>Your account settings are managed securely.</span>
                </div>

            </div>

            {/* Confirmation Modal */}
            {selectedAction && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
                    onClick={() => setSelectedAction(null)}
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-md rounded-3xl border border-white/10 bg-[#171717] p-6 shadow-2xl sm:p-7"
                    >

                        {/* Modal Header */}
                        <div className="mb-6 flex items-center justify-between">
                            <div
                                className={`flex h-12 w-12 items-center justify-center rounded-xl ${selectedAction.bg}`}
                            >
                                <selectedAction.icon
                                    size={24}
                                    className={selectedAction.color}
                                />
                            </div>

                            <button
                                onClick={() => setSelectedAction(null)}
                                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-gray-400 transition hover:bg-white/10 hover:text-white"
                            >
                                <RiCloseLine size={20} />
                            </button>
                        </div>

                        {/* Modal Content */}
                        <h2 className="text-xl font-semibold">
                            {selectedAction.title}?
                        </h2>

                        <p className="mt-3 text-sm leading-relaxed text-gray-400">
                            {selectedAction.warning}
                        </p>

                       

                        {/* Buttons */}
                        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row">
                            <button
                                onClick={() => setSelectedAction(null)}
                                className="flex-1 rounded-xl border border-white/10 bg-white/0.04 px-4 py-3 text-sm font-medium text-gray-300 transition hover:bg-white/10"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleConfirm}
                                className="flex-1 rounded-xl bg-red-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-600 active:scale-[0.98]"
                            >
                                {selectedAction.button}
                            </button>
                        </div>

                    </div>
                </div>
            )}

        </div>
    );
};

export default Settings;