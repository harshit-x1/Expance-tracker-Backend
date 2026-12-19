
import React, { useState } from 'react';

import AddMoney from './AddMoney';
import SpendMoney from './SpendMoney';
import { useSelector } from 'react-redux';

const TotalBalance = () => {
    const users = useSelector((state) => state.users.users)

    return (
        <>
            <div className="relative overflow-hidden min-h-60 rounded-2xl p-6 md:p-8 bg-gradient-to-br from-sky-200 via-blue-300 to-blue-500 text-black">

                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-700">
                            Total Balance
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                            Your current account balance
                        </p>
                    </div>

                    <button className="w-10 h-10 rounded-full bg-white/60 hover:bg-white/80 transition flex items-center justify-center text-xl">
                        <i className="ri-arrow-up-right-line"></i>
                    </button>
                </div>

                {/* Balance */}
                <div className="mt-9 relative z-10">
                    <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
                        ₹{users?.TotalBalance}
                        <span className="text-2xl text-gray-700">.00</span>
                    </h1>

                    {/* Add Money Button */}
                    <div className='flex gap-5'>
                        <AddMoney/>
                        <SpendMoney/>
                    </div>
                </div>

                {/* Mini Chart */}
                <div className="absolute bottom-0 right-5 flex items-end gap-1 h-20 opacity-40 pointer-events-none">
                    {[25, 40, 30, 55, 45, 65, 50, 75, 60, 90, 70, 100].map((height, index) => (
                        <div
                            key={index}
                            style={{ height: `${height}%` }}
                            className="w-2 md:w-3 bg-black rounded-t-sm"
                        />
                    ))}
                </div>

                {/* Decorative Circle */}
                <div className="absolute -right-16 -top-20 w-64 h-64 rounded-full border border-black/10 pointer-events-none"></div>
                <div className="absolute -right-8 -top-12 w-48 h-48 rounded-full border border-black/10 pointer-events-none"></div>

            </div>
        </>
    );
};

export default TotalBalance;
