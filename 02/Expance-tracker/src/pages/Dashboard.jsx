import Savings from "../Components/Saving";
import TopSpending from "../Components/TopSpending";
import TotalBalance from "../Components/TotalBalance";
import TransactionHistory from "../Components/TransationHistory";

const Dashboard = () => {
    return (
        <div className="w-full p-4 md:p-6 lg:p-8">

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-5 items-stretch">

                {/* Total Balance */}
                <div className="md:col-span-2 xl:col-span-8 min-w-0">
                    <TotalBalance />
                </div>

                {/* Transaction History */}
                <div className="md:col-span-2 xl:col-span-4 xl:row-span-2 min-w-0">
                    <TransactionHistory />
                </div>

                {/* Top Spending */}
                <div className="xl:col-span-4 min-w-0">
                    <TopSpending />
                </div>

                {/* Savings */}
                <div className="xl:col-span-4 min-w-0">
                    <Savings />
                </div>

            </div>
        </div>
    );
};

export default Dashboard;