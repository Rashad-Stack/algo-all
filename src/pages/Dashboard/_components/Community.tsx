import React, { useEffect, useMemo, useState, type JSX } from "react";
import {
    Tabs,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs";
import Pagination from "./Pagination";
import filter from "../../../icons2/filter.svg";
import checkmark from "../../../icons2/checkmark.png";
import favoriteicon from "../../../icons2/favoriteicon.png";


const PUBLIC_STRATEGIES = [
    { id: 1, name: "Momentum Trader", creator: "John Doe", returns: "15.2%", trades: 42, winRate: "68%" },
    { id: 2, name: "Value Hunter", creator: "Anonymous", returns: "12.8%", trades: 28, winRate: "75%" },
    { id: 3, name: "Swing Master", creator: "Alice Smith", returns: "11.5%", trades: 35, winRate: "62%" },
    { id: 4, name: "Breakout Pro", creator: "Eve Martin", returns: "9.1%", trades: 22, winRate: "59%" },
    { id: 5, name: "Mean Revert", creator: "Sam Lee", returns: "7.8%", trades: 50, winRate: "64%" },
    { id: 6, name: "Arb Bot", creator: "Anon Dev", returns: "6.4%", trades: 18, winRate: "55%" },
    { id: 7, name: "Trend Catcher", creator: "John Doe", returns: "14.8%", trades: 62, winRate: "70%" },
    { id: 8, name: "Value Hunter 2", creator: "Anonymous", returns: "10.3%", trades: 30, winRate: "68%" },
    { id: 9, name: "Swing Master Alt", creator: "Alice Smith", returns: "11.0%", trades: 40, winRate: "61%" },
    { id: 10, name: "Corner Trader", creator: "Zed Tan", returns: "8.9%", trades: 29, winRate: "57%" },
];

const USER_LEADERBOARD = [
    { id: 1, name: "John Doe", performance: "15.2%", strategies: 3, followers: 24, joined: "12/1/2023", favorited: false },
    { id: 2, name: "Alice Smith", performance: "11.5%", strategies: 2, followers: 18, joined: "11/15/2023", favorited: false },
    { id: 3, name: "Bob Wilson", performance: "9.8%", strategies: 4, followers: 12, joined: "1/5/2024", favorited: true },
    { id: 4, name: "John Mark", performance: "15.2%", strategies: 3, followers: 24, joined: "12/1/2023", favorited: false },
    { id: 5, name: "Steve Smith", performance: "11.5%", strategies: 2, followers: 18, joined: "11/15/2023", favorited: false },
    { id: 6, name: "Charles Wilson", performance: "9.8%", strategies: 4, followers: 12, joined: "1/5/2024", favorited: true },
    { id: 7, name: "Bob Marley", performance: "9.8%", strategies: 4, followers: 12, joined: "1/5/2024", favorited: true },
    { id: 8, name: "Bob Dylan", performance: "9.8%", strategies: 4, followers: 12, joined: "1/5/2024", favorited: true },
    { id: 9, name: "Ana Bell", performance: "12.0%", strategies: 1, followers: 8, joined: "3/3/2024", favorited: false },
    { id: 10, name: "Cora Lane", performance: "10.1%", strategies: 2, followers: 15, joined: "2/10/2024", favorited: false },
];

/* Favorited user strategies dataset (mock). We'll also derive favorites from user favorites (if needed) */
const FAVORITED_STRATEGIES = [
    { id: 101, name: "Swing Master", creator: "Alice Smith", returns: "11.5%", trades: 35, winRate: "62%" },
    { id: 102, name: "Momentum Trader", creator: "John Doe", returns: "15.2%", trades: 42, winRate: "68%" },
    { id: 103, name: "Value Hunter", creator: "Anonymous", returns: "12.8%", trades: 28, winRate: "75%" },
    { id: 104, name: "Trend Catcher", creator: "John Doe", returns: "14.8%", trades: 62, winRate: "70%" },
    { id: 105, name: "Breakout Pro", creator: "Eve Martin", returns: "9.1%", trades: 22, winRate: "59%" },
    { id: 106, name: "Mean Revert", creator: "Sam Lee", returns: "7.8%", trades: 50, winRate: "64%" },
    { id: 107, name: "Corner Trader", creator: "Zed Tan", returns: "8.9%", trades: 29, winRate: "57%" },
    { id: 108, name: "Arb Bot", creator: "Anon Dev", returns: "6.4%", trades: 18, winRate: "55%" },
    { id: 109, name: "Swing Master Alt", creator: "Alice Smith", returns: "11.0%", trades: 40, winRate: "61%" },
    { id: 110, name: "Value Hunter 2", creator: "Anonymous", returns: "10.3%", trades: 30, winRate: "68%" },
];

export default function Community(): JSX.Element {
    const tabs = ["Public Strategies", "User Leaderboard", "Favorited User Strategies"];

    const [activeTab, setActiveTab] = useState<string>(tabs[0]);
    const [filterOpen, setFilterOpen] = useState(false);
    const [activeStrategyFilter, setActiveStrategyFilter] = useState<string>("All Strategies");
    const [activeUserFilter, setActiveUserFilter] = useState<string>("All Users");
    const [selectedRow, setSelectedRow] = useState<number | null>(null);

    // Data state
    const [publicData] = useState(PUBLIC_STRATEGIES);
    const [users, setUsers] = useState(USER_LEADERBOARD);
    const [favoritedData] = useState(FAVORITED_STRATEGIES);

    // Pagination states (separate per tab)
    const [publicPage, setPublicPage] = useState(1);
    const [usersPage, setUsersPage] = useState(1);
    const [favPage, setFavPage] = useState(1);
    const [rowsPerPage] = useState(5);

    // Placeholders for search input
    const placeholders: Record<string, string> = {
        "Public Strategies": "Search strategies or creators...",
        "User Leaderboard": "Search users...",
        "Favorited User Strategies": "Search favorited strategies...",
    };

    // Derived: favorited strategies taken from favoritedData (mock) OR optionally from users favorites.
    // For this example we'll use favoritedData as the source for the favorites table.
    const totalPublicPages = Math.max(1, Math.ceil(publicData.length / rowsPerPage));
    const totalUserPages = Math.max(1, Math.ceil(users.length / rowsPerPage));
    const totalFavPages = Math.max(1, Math.ceil(favoritedData.length / rowsPerPage));

    // Slices
    const publicSlice = useMemo(() => {
        const start = (publicPage - 1) * rowsPerPage;
        return publicData.slice(start, start + rowsPerPage);
    }, [publicData, publicPage, rowsPerPage]);

    const userSlice = useMemo(() => {
        const start = (usersPage - 1) * rowsPerPage;
        return users.slice(start, start + rowsPerPage);
    }, [users, usersPage, rowsPerPage]);

    const favSlice = useMemo(() => {
        const start = (favPage - 1) * rowsPerPage;
        return favoritedData.slice(start, start + rowsPerPage);
    }, [favoritedData, favPage, rowsPerPage]);

    // Reset relevant pagination when filters or tab changes (you requested this)
    useEffect(() => {
        // When switching tab reset selection and small UI things
        setSelectedRow(null);
        // Reset pages when tab changes
        setPublicPage(1);
        setUsersPage(1);
        setFavPage(1);
    }, [activeTab]);

    useEffect(() => {
        // Reset pages when filters change
        setPublicPage(1);
        setUsersPage(1);
        setFavPage(1);
    }, [activeStrategyFilter, activeUserFilter]);

    // Toggle favorite on user row
    const toggleFavorite = (id: number) => {
        setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, favorited: !u.favorited } : u)));
    };

    // For the filter dropdown (close it on outside click) — basic handler:
    useEffect(() => {
        const onDocClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            // If click not on the filter icon or inside filter container, close it
            if (!target.closest(".community-filter-menu") && !target.closest(".community-filter-btn")) {
                setFilterOpen(false);
            }
        };
        if (filterOpen) document.addEventListener("click", onDocClick);
        return () => document.removeEventListener("click", onDocClick);
    }, [filterOpen]);

    return (
        <div className="p-6 w-full">
            {/* Tabs */}
            <div className="mb-6 w-full">
                <Tabs
                    defaultValue={tabs[0]}
                    value={activeTab}
                    onValueChange={(v) => setActiveTab(String(v))}
                >
                    <TabsList className="w-full flex bg-white p-1 gap-0">
                        {tabs.map((t) => (
                            <TabsTrigger
                                key={t}
                                value={t}
                                className={`
                        flex-1 flex items-center justify-center
                        px-6 py-2 text-sm font-medium cursor-pointer transition-all
                        border bg-white border-gray-200

                        data-[state=active]:bg-[#ef8b1d]/30
                        data-[state=active]:border-[#ef8b1d]/30
                        data-[state=active]:text-black
                        data-[state=active]:shadow
                    `}
                            >
                                {t}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </Tabs>
            </div>



            {/* Search + Filter Panel */}
            <div className="bg-white p-6 rounded-xl border border-[#E2E8F0] relative">
                <div className="flex flex-col md:flex-row items-center gap-4 justify-between mb-4">
                    <input
                        type="text"
                        placeholder={placeholders[activeTab]}
                        className="w-full md:flex-1 px-4 py-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
                        aria-label="search"
                    />

                    <div className="flex items-center gap-3">
                        {/* Example small select to mimic All Users select in screenshot */}
                        {activeTab === "User Leaderboard" && (
                            <select
                                className="hidden sm:block border rounded px-3 py-2 bg-white cursor-pointer text-sm"
                                onChange={(e) => {
                                    setActiveUserFilter(e.target.value);
                                }}
                                value={activeUserFilter}
                            >
                                <option>All Users</option>
                                <option>Top Performers</option>
                                <option>Active Traders</option>
                            </select>
                        )}

                        {/* Filter button */}
                        <button
                            className="community-filter-btn p-2 rounded-lg border border-[#E2E8F0] cursor-pointer hover:bg-gray-50"
                            onClick={() => setFilterOpen((s) => !s)}
                            aria-label="open filters"
                        >
                            <img src={filter} alt="filter" className="w-5 h-5" />
                        </button>

                        {/* Filter menu (absolute) */}
                        {filterOpen && (
                            <div className="community-filter-menu absolute right-6 top-16 w-64 bg-white rounded-xl shadow-lg border p-4 text-sm z-50">
                                <div className="mb-3 font-medium">Sort by Strategies</div>

                                {["All Strategies", "Top Performers", "Recently Created"].map((item) => (
                                    <div
                                        key={item}
                                        onClick={() => {
                                            setActiveStrategyFilter(item);
                                            setFilterOpen(false);
                                        }}
                                        className={`flex items-center gap-2 px-2 py-1 rounded cursor-pointer mb-1 ${activeStrategyFilter === item ? "" : "hover:bg-gray-50"
                                            }`}
                                    >
                                        {/* show checkmark (left) only when selected */}
                                        {activeStrategyFilter === item ? (
                                            <img src={checkmark} alt="selected" className="w-4 h-4" />
                                        ) : (
                                            <div className="w-4" />
                                        )}
                                        <span className={activeStrategyFilter === item ? "font-semibold" : ""}>{item}</span>
                                    </div>
                                ))}

                                <div className="mt-4 mb-3 font-medium">Sort by User</div>

                                {["All Users", "Top Performers", "Active Traders"].map((item) => (
                                    <div
                                        key={item}
                                        onClick={() => {
                                            setActiveUserFilter(item);
                                            setFilterOpen(false);
                                        }}
                                        className={`flex items-center gap-2 px-2 py-1 rounded cursor-pointer mb-1 ${activeUserFilter === item ? "" : "hover:bg-gray-50"
                                            }`}
                                    >
                                        {activeUserFilter === item ? (
                                            <img src={checkmark} alt="selected" className="w-4 h-4" />
                                        ) : (
                                            <div className="w-4" />
                                        )}
                                        <span className={activeUserFilter === item ? "font-semibold" : ""}>{item}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* -------------------------
            PUBLIC STRATEGIES TABLE
           ------------------------- */}
                {activeTab === "Public Strategies" && (
                    <div className="mt-6">
                        <div className="overflow-x-auto rounded-2xl border border-[#FCD9A2]">
                            <table className="w-full min-w-[720px] text-sm border-collapse overflow-hidden rounded-2xl">
                                <thead>
                                    <tr className="bg-[#F8FAFC] text-left text-[#64748B]">
                                        <th className="p-3 rounded-tl-2xl w-12">
                                            <input type="checkbox" className="cursor-pointer" />
                                        </th>
                                        <th className="p-3">Strategy Name</th>
                                        <th className="p-3">Creator</th>
                                        <th className="p-3">Returns</th>
                                        <th className="p-3">Trades</th>
                                        <th className="p-3 rounded-tr-2xl">Win Rate</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {publicSlice.map((row, idx) => {
                                        const isLast = idx === publicSlice.length - 1 && publicPage === totalPublicPages;
                                        return (
                                            <tr
                                                key={row.id}
                                                className={`cursor-pointer transition hover:bg-[#F8E4CC] ${idx % 2 === 0 ? "bg-[#FFF8F0]" : "bg-white"}`}
                                                onClick={() => setSelectedRow(row.id)}
                                            >
                                                <td className={`p-3 ${isLast ? "rounded-bl-2xl" : ""}`}>
                                                    <input type="checkbox" className="cursor-pointer" />
                                                </td>
                                                <td className="p-3 font-medium text-[#020817]">{row.name}</td>
                                                <td className="p-3">
                                                    {row.creator === "Anonymous" ? <span className="bg-gray-200 text-xs px-2 py-1 rounded-full">{row.creator}</span> : row.creator}
                                                </td>
                                                <td className="p-3 text-green-600">{row.returns}</td>
                                                <td className="p-3">{row.trades}</td>
                                                <td className={`p-3 ${isLast ? "rounded-br-2xl" : ""}`}>{row.winRate}</td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        {/* Footer with pagination */}
                        <div className="mt-3 flex items-center justify-between text-sm">
                            <p>Showing {(publicPage - 1) * rowsPerPage + 1}-{Math.min(publicPage * rowsPerPage, publicData.length)} of {publicData.length} Rows.</p>

                            <div className="flex items-center gap-6">
                                <div className="flex items-center gap-2">
                                    <span>Rows per page</span>
                                    <select
                                        value={rowsPerPage}
                                        onChange={() => { }} // rowsPerPage fixed here but could be made changeable
                                        className="border rounded px-2 py-1 bg-white cursor-pointer"
                                    >
                                        <option>5</option>
                                    </select>
                                </div>

                                <Pagination currentPage={publicPage} totalPages={totalPublicPages} onPageChange={(p) => setPublicPage(p)} />
                            </div>
                        </div>
                    </div>
                )}

                {/* -------------------------
            USER LEADERBOARD TABLE
           ------------------------- */}
                {activeTab === "User Leaderboard" && (
                    <div className="mt-6">
                        <div className="overflow-x-auto rounded-2xl border border-[#FCD9A2]">
                            <table className="w-full min-w-[820px] text-sm border-collapse overflow-hidden rounded-2xl">
                                <thead>
                                    <tr className="bg-[#F8FAFC] text-left text-[#64748B]">
                                        <th className="p-3 rounded-tl-2xl">User</th>
                                        <th className="p-3">Performance</th>
                                        <th className="p-3">Strategies</th>
                                        <th className="p-3">Followers</th>
                                        <th className="p-3">Joined</th>
                                        <th className="p-3 rounded-tr-2xl">Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {userSlice.map((row, idx) => {
                                        const isSelected = selectedRow === row.id;
                                        return (
                                            <tr
                                                key={row.id}
                                                onClick={() => setSelectedRow(row.id)}
                                                className={`cursor-pointer transition ${isSelected ? "bg-[#F8E4CC]" : idx % 2 === 0 ? "bg-[#FFF8F0]" : "bg-white"
                                                    } hover:bg-[#F8E4CC]`}
                                            >
                                                <td className={`p-3 font-medium`}>{row.name}</td>
                                                <td className="p-3 text-green-600">{row.performance}</td>
                                                <td className="p-3">{row.strategies}</td>
                                                <td className="p-3">{row.followers}</td>
                                                <td className="p-3">{row.joined}</td>
                                                <td className="p-3">
                                                    {row.favorited ? (
                                                        <button
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                toggleFavorite(row.id);
                                                            }}
                                                            className="flex items-center gap-2 bg-[#FCD9A2] text-[#7A4E24] px-3 py-1 rounded-lg cursor-pointer"
                                                        >
                                                            <img src={favoriteicon} alt="fav" className="w-4 h-4" />
                                                            Favorited
                                                        </button>
                                                    ) : (
                                                        <button
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                toggleFavorite(row.id);
                                                            }}
                                                            className="flex items-center gap-2 border border-[#D0D5DD] px-3 py-1 rounded-lg cursor-pointer hover:bg-gray-50"
                                                        >
                                                            <img src={favoriteicon} alt="fav" className="w-4 h-4 opacity-50" />
                                                            Favorite
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        {/* Footer w/ pagination */}
                        <div className="mt-3 flex items-center justify-between text-sm">
                            <p>Showing {(usersPage - 1) * rowsPerPage + 1}-{Math.min(usersPage * rowsPerPage, users.length)} of {users.length} Rows.</p>

                            <div className="flex items-center gap-6">
                                <div className="flex items-center gap-2">
                                    <span>Rows per page</span>
                                    <select value={rowsPerPage} onChange={() => { }} className="border rounded px-2 py-1 bg-white cursor-pointer">
                                        <option>5</option>
                                    </select>
                                </div>

                                <Pagination currentPage={usersPage} totalPages={totalUserPages} onPageChange={(p) => setUsersPage(p)} />
                            </div>
                        </div>
                    </div>
                )}

                {/* -------------------------
            FAVORITED USER STRATEGIES TABLE
           ------------------------- */}
                {activeTab === "Favorited User Strategies" && (
                    <div className="mt-6">
                        <div className="overflow-x-auto rounded-2xl border border-[#FCD9A2]">
                            <table className="w-full min-w-[720px] text-sm border-collapse overflow-hidden rounded-2xl">
                                <thead>
                                    <tr className="bg-[#F8FAFC] text-left text-[#64748B]">
                                        <th className="p-3 rounded-tl-2xl w-12"></th>
                                        <th className="p-3">Strategy Name</th>
                                        <th className="p-3">Creator</th>
                                        <th className="p-3">Returns</th>
                                        <th className="p-3">Trades</th>
                                        <th className="p-3 rounded-tr-2xl">Win Rate</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {favSlice.map((row, idx) => {
                                        return (
                                            <tr key={row.id} className={`${idx % 2 === 0 ? "bg-[#FFF8F0]" : "bg-white"} hover:bg-[#F8E4CC] transition cursor-pointer`}>
                                                <td className="p-3">
                                                    <input type="checkbox" className="cursor-pointer" />
                                                </td>
                                                <td className="p-3 font-medium text-[#020817]">{row.name}</td>
                                                <td className="p-3">{row.creator}</td>
                                                <td className="p-3 text-green-600">{row.returns}</td>
                                                <td className="p-3">{row.trades}</td>
                                                <td className="p-3">{row.winRate}</td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        {/* Footer with pagination (favorited) */}
                        <div className="mt-3 flex items-center justify-between text-sm">
                            <p>Showing {(favPage - 1) * rowsPerPage + 1}-{Math.min(favPage * rowsPerPage, favoritedData.length)} of {favoritedData.length} Rows.</p>

                            <div className="flex items-center gap-6">
                                <div className="flex items-center gap-2">
                                    <span>Rows per page</span>
                                    <select disabled className="border rounded px-2 py-1 bg-white">
                                        <option>5</option>
                                    </select>
                                </div>

                                <Pagination currentPage={favPage} totalPages={totalFavPages} onPageChange={(p) => setFavPage(p)} />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
