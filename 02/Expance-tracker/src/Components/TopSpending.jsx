import React from 'react';
import { useSelector } from 'react-redux';

const TopSpending = () => {
    const users = useSelector((state) => state.users.users);

    const colors = [
        { bg: 'bg-sky-400', hex: '#38bdf8' },
        { bg: 'bg-purple-400', hex: '#c084fc' },
        { bg: 'bg-emerald-400', hex: '#34d399' },
        { bg: 'bg-orange-400', hex: '#fb923c' },
        { bg: 'bg-pink-400', hex: '#f472b6' },
        { bg: 'bg-yellow-400', hex: '#facc15' },
    ];

    // Only expense transactions
    const expenses = (users?.transactions || []).filter(
        (item) => item.type === 'expense'
    );

    // Category-wise spending
    const categoryTotals = {};

    expenses.forEach((item) => {

        // Old transactions have category: "spend"
        const category =
            item.category?.toLowerCase() === 'spend'
                ? item.name || item.title || 'Others'
                : item.category || item.name || item.title || 'Others';

        const amount = Number(item.amount || 0);

        categoryTotals[category] =
            (categoryTotals[category] || 0) + amount;
    });

    const totalSpent = Object.values(categoryTotals).reduce(
        (total, amount) => total + amount,
        0
    );

    const categories = Object.entries(categoryTotals)
        .map(([name, amount], index) => ({
            name,
            amount,
            percent: totalSpent > 0 ? (amount / totalSpent) * 100 : 0,
            color: colors[index % colors.length].bg,
            hex: colors[index % colors.length].hex,
        }))
        .sort((a, b) => b.amount - a.amount);

    let currentPercent = 0;

    const chartGradient = categories.length
        ? `conic-gradient(${categories.map((item) => {
            const start = currentPercent;
            currentPercent += item.percent;

            return `${item.hex} ${start}% ${currentPercent}%`;
        }).join(', ')})`
        : '#303030';

    return (
        <div className="h-full bg-[#171717] border border-white/5 rounded-2xl p-5 md:p-6 text-white flex flex-col">

            <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Top Spending</h2>
                <i className="ri-more-fill text-gray-400 text-xl"></i>
            </div>

            {/* Donut Chart */}
            <div className="flex justify-center py-7">
                <div
                    className="w-44 h-44 rounded-full flex items-center justify-center"
                    style={{ background: chartGradient }}
                >
                    <div className="w-32 h-32 rounded-full bg-[#171717] flex flex-col items-center justify-center">

                        <span className="text-2xl font-semibold">
                            ₹{totalSpent.toLocaleString('en-IN')}
                        </span>

                        <span className="text-xs text-gray-500 mt-1">
                            Total Spent
                        </span>

                    </div>
                </div>
            </div>

            {/* Category List */}
            <div className="space-y-4 mt-auto">

                {categories.length > 0 ? (
                    categories.map((item) => (
                        <div key={item.name}>

                            <div className="flex items-center justify-between text-sm mb-2">

                                <div className="flex items-center gap-2 min-w-0">

                                    <span
                                        className={`w-2.5 h-2.5 shrink-0 rounded-full ${item.color}`}
                                    ></span>

                                    <span className="text-gray-300 truncate">
                                        {item.name}
                                    </span>

                                </div>

                                <div className="flex items-center gap-3 shrink-0">

                                    <span className="text-white font-medium">
                                        ₹{item.amount.toLocaleString('en-IN')}
                                    </span>

                                    <span className="text-gray-500 text-xs">
                                        {item.percent.toFixed(1)}%
                                    </span>

                                </div>

                            </div>

                            <div className="w-full h-1.5 rounded-full bg-[#303030] overflow-hidden">

                                <div
                                    className={`h-full rounded-full ${item.color} transition-all duration-500`}
                                    style={{
                                        width: `${item.percent}%`
                                    }}
                                ></div>

                            </div>

                        </div>
                    ))
                ) : (
                    <div className="text-center py-6">

                        <i className="ri-pie-chart-line text-3xl text-gray-600"></i>

                        <p className="text-sm text-gray-400 mt-2">
                            No expenses yet
                        </p>

                    </div>
                )}

            </div>
        </div>
    );
};

export default TopSpending;