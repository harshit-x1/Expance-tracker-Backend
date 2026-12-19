
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
    RiArrowLeftLine,
    RiArrowDownLine,
    RiArrowUpLine,
    RiSearchLine,
    RiExchangeDollarLine
} from "@remixicon/react";

const AllTransactions = () => {
    const users = useSelector((state) => state.users.users);

    const [activeFilter, setActiveFilter] = useState("all");
    const [search, setSearch] = useState("");

    const transactions = [...(users?.transactions || [])]
        .sort((a, b) => new Date(b.date) - new Date(a.date));

    const filteredTransactions = transactions.filter((item) => {
        const matchesFilter =
            activeFilter === "all" || item.type === activeFilter;

        const matchesSearch =
            `${item.name || ""} ${item.title || ""} ${item.category || ""}`
                .toLowerCase()
                .includes(search.toLowerCase());

        return matchesFilter && matchesSearch;
    });

    const totalIncome = transactions
        .filter(item => item.type === "income")
        .reduce((sum, item) => sum + Number(item.amount), 0);

    const totalExpense = transactions
        .filter(item => item.type === "expense")
        .reduce((sum, item) => sum + Number(item.amount), 0);

    return (
        <div className="min-h-screen bg-[#000000] px-4 py-7 text-white sm:px-6 lg:px-8">

            <div className="mx-auto max-w-6xl">

                {/* Header */}
                <div className="mb-8">
                    <Link
                        to="/"
                        className="mb-5 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-white"
                    >
                        <RiArrowLeftLine size={18} />
                        Back to Dashboard
                    </Link>

                    <h1 className="text-2xl font-semibold sm:text-3xl">
                        Transactions
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        View and manage your complete transaction history.
                    </p>
                </div>

                {/* Summary */}
                <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2">

                    <div className="rounded-2xl border border-white/5 bg-[#171717] p-5">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
                                <RiArrowDownLine size={21} />
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">Total Income</p>
                                <h2 className="mt-1 text-xl font-semibold">
                                    ₹{totalIncome.toLocaleString("en-IN")}
                                </h2>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-white/5 bg-[#171717] p-5">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-400/10 text-red-400">
                                <RiArrowUpLine size={21} />
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">Total Expenses</p>
                                <h2 className="mt-1 text-xl font-semibold">
                                    ₹{totalExpense.toLocaleString("en-IN")}
                                </h2>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Transactions Card */}
                <div className="rounded-2xl border border-white/5 bg-[#171717] p-4 sm:p-6">

                    {/* Filters */}
                    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                        <div className="flex gap-2 overflow-x-auto">
                            {["all", "income", "expense"].map(filter => (
                                <button
                                    key={filter}
                                    onClick={() => setActiveFilter(filter)}
                                    className={`rounded-full px-4 py-2 text-sm capitalize transition ${activeFilter === filter
                                            ? "bg-white text-black"
                                            : "bg-[#252525] text-gray-400 hover:text-white"
                                        }`}
                                >
                                    {filter === "all" ? "All" : filter}
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#111] px-3 py-2.5">
                            <RiSearchLine size={18} className="text-gray-500" />

                            <input
                                type="text"
                                placeholder="Search transactions..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600 sm:w-52"
                            />
                        </div>

                    </div>

                    {/* List */}
                    <div className="divide-y divide-white/5">

                        {filteredTransactions.length > 0 ? (
                            filteredTransactions.map((item, index) => (
                                <div
                                    key={item.id || `${item.title}-${item.date}-${index}`}
                                    className="flex items-center justify-between gap-3 py-4"
                                >

                                    <div className="flex min-w-0 items-center gap-3">

                                        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.type === "income"
                                                ? "bg-emerald-400/10 text-emerald-400"
                                                : "bg-red-400/10 text-red-400"
                                            }`}>
                                            {item.type === "income"
                                                ? <RiArrowDownLine size={21} />
                                                : <RiArrowUpLine size={21} />
                                            }
                                        </div>

                                        <div className="min-w-0">
                                            <h3 className="truncate text-sm font-medium text-white">
                                                {item.name || item.title}
                                            </h3>

                                            <p className="mt-1 text-xs text-gray-500">
                                                {item.date} · {item.category}
                                            </p>
                                        </div>

                                    </div>

                                    <p className={`shrink-0 text-sm font-semibold ${item.type === "income"
                                            ? "text-emerald-400"
                                            : "text-red-400"
                                        }`}>
                                        {item.type === "income" ? "+" : "-"}₹
                                        {Number(item.amount).toLocaleString("en-IN")}
                                    </p>

                                </div>
                            ))
                        ) : (
                            <div className="py-16 text-center">
                                <RiExchangeDollarLine
                                    size={35}
                                    className="mx-auto text-gray-600"
                                />

                                <p className="mt-3 text-sm text-gray-400">
                                    No transactions found.
                                </p>
                            </div>
                        )}

                    </div>

                    <p className="mt-5 text-xs text-gray-600">
                        Showing {filteredTransactions.length} of {transactions.length} transactions
                    </p>

                </div>

            </div>
        </div>
    );
};

export default AllTransactions;
