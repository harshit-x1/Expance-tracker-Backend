
import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

import {
    RiHome5Line,
    RiPieChartLine,
    RiExchangeDollarLine,
    RiWallet3Line,
    RiPriceTag3Line,
    RiNotification3Line,
    RiSettings3Line,
    RiArrowDownSLine,
    RiMenu3Line,
    RiCloseLine
} from '@remixicon/react';
import { useSelector } from 'react-redux';

const Navbar = () => {
    const nevigate = useNavigate();

    const users = useSelector((state) => state.users.users);

    const [menuOpen, setMenuOpen] = useState(false);

    const navItems = [
        { name: 'Dashboard', path: '/', icon: RiHome5Line },
    ];
    const settingbtn = () => {
        nevigate('/setting')
    }

    return (
        <div className="w-full px-4 sm:px-5 pt-4 flex justify-center">

            <nav className="relative w-full max-w-1350px px-5 sm:px-6 py-3 flex items-center justify-between gap-4 shadow-2xl">

                {/* Logo */}

                <div className="flex items-center gap-2.5 shrink-0">
                    <div className="w-9 h-9 rounded-xl bg-emerald-400 flex items-center justify-center text-black text-xl font-bold">
                        ◈
                    </div>

                    <span className="text-white text-lg sm:text-xl font-semibold">
                        Expensify
                    </span>
                </div>


                {/* Desktop Navigation */}

                <div className="hidden lg:flex items-center gap-1.5 bg-[#171717] border border-white/0.04 p-1.5 rounded-full">

                    {navItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                className={({ isActive }) =>
                                    `flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-all duration-300
                                    ${isActive
                                        ? 'bg-white text-black'
                                        : 'text-neutral-400 hover:text-white hover:bg-white/0.06'
                                    }`
                                }
                            >
                                <Icon size={17} />
                                {item.name}
                            </NavLink>
                        );
                    })}

                </div>


                {/* Right Actions */}

                <div className="flex items-center gap-2 sm:gap-3">



                    {users ?
                        <>
                            <Link to='profile'
                                className="flex items-center gap-2 pl-1.5 pr-2 py-1">
                                <div className="w-8 h-8 rounded-full bg-emerald-400 text-black font-semibold flex items-center justify-center text-sm">
                                    {users?.username?.slice(0, 1)}
                                </div>
                            </Link>

                            <button
                                onClick={settingbtn}
                                className="flex w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#171717] text-neutral-300 items-center justify-center hover:bg-[#252525] transition"
                            >
                                <RiSettings3Line size={19} />
                            </button>

                            <button
                                onClick={() => setMenuOpen(!menuOpen)}
                                className="lg:hidden w-9 h-9 rounded-lg bg-[#171717] text-white flex items-center justify-center"
                            >
                                {menuOpen
                                    ? <RiCloseLine size={22} />
                                    : <RiMenu3Line size={22} />
                                }
                            </button>
                        </>
                        :
                        <Link to='login'
                            className="flex items-center gap-2 pl-1.5 pr-2 py-1">
                            <div className="w-12 h-8 rounded bg-emerald-400 text-black font-semibold flex items-center justify-center text-sm">
                                Login
                            </div>
                        </Link>
                    }

                    {/* Mobile Menu Button */}



                </div>


                {/* Mobile Navigation */}

                {menuOpen && (
                    <div className="absolute top-full left-0 right-0 mt-3 lg:hidden bg-[#171717] border border-white/10 rounded-xl p-3 z-50 shadow-2xl">

                        {navItems.map((item) => {
                            const Icon = item.icon;

                            return (
                                <NavLink
                                    key={item.name}
                                    to={item.path}
                                    onClick={() => setMenuOpen(false)}
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition
                                        ${isActive
                                            ? 'bg-white text-black'
                                            : 'text-neutral-400 hover:text-white hover:bg-white/0.06'
                                        }`
                                    }
                                >
                                    <Icon size={18} />
                                    {item.name}
                                </NavLink>
                            );
                        })}

                    </div>
                )}

            </nav>

        </div>
    );
};

export default Navbar;
