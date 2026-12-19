
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
    RiArrowDownLine,
    RiArrowUpLine,
} from "@remixicon/react";

const TransactionHistory = () => {
    const navigate = useNavigate();
    const { users } = useSelector((state) => state.users);

    const [activeFilter, setActiveFilter] = useState('all');

    // Latest 6 transactions
    const allTransactions = [...(users?.transactions || [])]
        .slice(-6)
        .reverse();

    // Filter transactions
    const transactions = allTransactions.filter((item) => {
        if (activeFilter === 'income') {
            return item.type === 'income';
        }

        if (activeFilter === 'expense') {
            return item.type === 'expense';
        }

        return true;
    });

    const filterButton = (label, value) => (
        <button
            key={value}
            onClick={() => setActiveFilter(value)}
            className={`px-4 py-2 rounded-full text-xs whitespace-nowrap transition
                ${activeFilter === value
                    ? 'bg-white text-black font-medium'
                    : 'bg-[#292929] text-gray-400 hover:text-white'
                }`}
        >
            {label}
        </button>
    );

    const AllTransactions = () => {
        navigate('/alltransactions');
    };

    return (
        <div className="h-full bg-[#171717] border border-white/5 rounded-2xl p-5 md:p-6 text-white flex flex-col">

            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-lg font-semibold">
                        Transaction History
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">
                        Your recent transactions
                    </p>
                </div>

                <button
                    onClick={AllTransactions}
                    className="w-9 h-9 rounded-full bg-[#292929] hover:bg-[#353535] transition flex items-center justify-center"
                >
                    <i className="ri-arrow-up-right-line text-lg"></i>
                </button>
            </div>

            {/* Filters */}
            <div className="flex items-center gap-2 mb-5 overflow-x-auto [&::-webkit-scrollbar]:hidden">
                {filterButton('All', 'all')}
                {filterButton('Income', 'income')}
                {filterButton('Expense', 'expense')}
            </div>

            {/* Transaction List */}
            <div className="flex-1">

                {transactions.length > 0 ? (
                    transactions.map((item, index) => (
                        <div
                            key={item.id || `${item.title}-${item.date}-${index}`}
                            className="flex items-center justify-between gap-3 py-4 border-b border-white/5 last:border-0"
                        >

                            {/* Left */}
                            <div className="flex items-center gap-3 min-w-0">

                                <div
                                    className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center
    ${item.type === 'income'
                                            ? 'bg-emerald-400/10 text-emerald-400'
                                            : 'bg-red-400/10 text-red-400'
                                        }`}
                                >
                                    {item.type === 'income' ? (
                                        <RiArrowDownLine size={22} />
                                    ) : (
                                        <RiArrowUpLine size={22} />
                                    )}
                                </div>

                                <div className="min-w-0">
                                    <h3 className="text-sm font-medium truncate">
                                        {item.name || item.title}
                                    </h3>

                                    <p className="text-xs text-gray-500 mt-1">
                                        {item.category}
                                    </p>

                                    <p className="text-[11px] text-gray-600 mt-1">
                                        {item.date}
                                    </p>
                                </div>

                            </div>

                            {/* Right */}
                            <div className="text-right shrink-0">

                                <p
                                    className={`text-sm font-semibold
                                    ${item.type === 'income'
                                            ? 'text-emerald-400'
                                            : 'text-red-400'
                                        }`}
                                >
                                    {item.type === 'income' ? '+' : '-'}₹
                                    {Number(item.amount).toLocaleString('en-IN')}
                                </p>

                                <span
                                    className={`inline-block mt-2 px-2 py-1 rounded-full text-[10px]
                                    ${item.type === 'income'
                                            ? 'bg-emerald-400/10 text-emerald-400'
                                            : 'bg-red-400/10 text-red-400'
                                        }`}
                                >
                                    {item.type === 'income' ? 'Income' : 'Expense'}
                                </span>

                            </div>

                        </div>
                    ))
                ) : (
                    <div className="flex items-center justify-center py-10">
                        <p className="text-sm text-gray-500">
                            No {activeFilter === 'all' ? '' : activeFilter} transactions found.
                        </p>
                    </div>
                )}

            </div>

            {/* View All */}
            <button
                onClick={AllTransactions}
                className="w-full mt-auto pt-5"
            >
                <span className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#252525] hover:bg-[#303030] text-sm text-gray-300 transition">
                    View All Transactions
                    <i className="ri-arrow-right-line"></i>
                </span>
            </button>

        </div>
    );
};

export default TransactionHistory;
