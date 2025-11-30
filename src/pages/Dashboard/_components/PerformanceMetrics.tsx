"use client";

import { useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import Pagination from "./Pagination";
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from "@/components/ui/select";

/* ---------------------------------------
   TYPES
---------------------------------------- */
type DetailedRow = {
    type: "detailed";
    date: string;
    totalPL: string;
    volatility: string;
    sharpe: string;
    drawdown: string;
    winRate: string;
    trades: number;
    charges: string;
};

type OverviewRow = {
    type: "overview";
    date: string;
    realizedPL: string;
    charges: string;
    trades: number;
    netRealizedPL: string;
};

type PerformanceRow = DetailedRow | OverviewRow;

/* ---------------------------------------
   DATASETS
---------------------------------------- */
const detailedData: DetailedRow[] = [
    {
        type: "detailed",
        date: "2024-01-29",
        totalPL: "+0.85%",
        volatility: "12.3%",
        sharpe: "1.20",
        drawdown: "-2.1%",
        winRate: "68%",
        trades: 145,
        charges: "$310.44",
    },
    {
        type: "detailed",
        date: "2024-01-22",
        totalPL: "+3.20%",
        volatility: "15.7%",
        sharpe: "1.45",
        drawdown: "-5.8%",
        winRate: "72%",
        trades: 89,
        charges: "$310.44",
    },
    {
        type: "detailed",
        date: "2024-01-15",
        totalPL: "+8.70%",
        volatility: "18.4%",
        sharpe: "1.65",
        drawdown: "-12.3%",
        winRate: "75%",
        trades: 234,
        charges: "$310.44",
    },
    {
        type: "detailed",
        date: "2024-01-29",
        totalPL: "+0.25%",
        volatility: "7.3%",
        sharpe: "1.20",
        drawdown: "-3.1%",
        winRate: "48%",
        trades: 145,
        charges: "$320.44",
    },
    {
        type: "detailed",
        date: "2024-01-22",
        totalPL: "+1.20%",
        volatility: "14.7%",
        sharpe: "1.45",
        drawdown: "-7.8%",
        winRate: "64%",
        trades: 34,
        charges: "$310.44",
    },
    {
        type: "detailed",
        date: "2024-01-15",
        totalPL: "+3.70%",
        volatility: "18.4%",
        sharpe: "1.65",
        drawdown: "-2.3%",
        winRate: "70%",
        trades: 254,
        charges: "$310.44",
    },
    {
        type: "detailed",
        date: "2024-01-29",
        totalPL: "+0.85%",
        volatility: "18.3%",
        sharpe: "1.20",
        drawdown: "-2.1%",
        winRate: "68%",
        trades: 145,
        charges: "$310.44",
    },
    {
        type: "detailed",
        date: "2024-01-22",
        totalPL: "+3.10%",
        volatility: "15.7%",
        sharpe: "1.45",
        drawdown: "-5.8%",
        winRate: "72%",
        trades: 59,
        charges: "$300.44",
    },
    {
        type: "detailed",
        date: "2024-01-15",
        totalPL: "+6.70%",
        volatility: "18.4%",
        sharpe: "1.05",
        drawdown: "-12.3%",
        winRate: "71%",
        trades: 234,
        charges: "$308.44",
    },
    {
        type: "detailed",
        date: "2024-01-22",
        totalPL: "+0.80%",
        volatility: "14.3%",
        sharpe: "1.20",
        drawdown: "-2.1%",
        winRate: "46%",
        trades: 175,
        charges: "$456.44",
    },
    {
        type: "detailed",
        date: "2024-01-22",
        totalPL: "+4.80%",
        volatility: "15.7%",
        sharpe: "1.45",
        drawdown: "-1.8%",
        winRate: "43%",
        trades: 98,
        charges: "$300.64",
    },
    {
        type: "detailed",
        date: "2024-01-15",
        totalPL: "+5.70%",
        volatility: "18.4%",
        sharpe: "1.65",
        drawdown: "-12.3%",
        winRate: "72%",
        trades: 234,
        charges: "$310.44",
    },
    {
        type: "detailed",
        date: "2025-01-29",
        totalPL: "+0.85%",
        volatility: "12.3%",
        sharpe: "1.20",
        drawdown: "-2.1%",
        winRate: "68%",
        trades: 145,
        charges: "$310.44",
    },
    {
        type: "detailed",
        date: "2024-01-22",
        totalPL: "+3.10%",
        volatility: "15.7%",
        sharpe: "1.45",
        drawdown: "-5.8%",
        winRate: "72%",
        trades: 89,
        charges: "$330.44",
    },
    {
        type: "detailed",
        date: "2024-01-15",
        totalPL: "+8.70%",
        volatility: "18.4%",
        sharpe: "1.65",
        drawdown: "-12.3%",
        winRate: "72%",
        trades: 234,
        charges: "$310.44",
    },
    {
        type: "detailed",
        date: "2024-01-29",
        totalPL: "+0.85%",
        volatility: "2.3%",
        sharpe: "1.20",
        drawdown: "-2.1%",
        winRate: "68%",
        trades: 145,
        charges: "$310.44",
    },
    {
        type: "detailed",
        date: "2024-01-22",
        totalPL: "+3.20%",
        volatility: "15.7%",
        sharpe: "1.45",
        drawdown: "-5.8%",
        winRate: "52%",
        trades: 89,
        charges: "$310.44",
    },
    {
        type: "detailed",
        date: "2024-01-15",
        totalPL: "+8.70%",
        volatility: "8.4%",
        sharpe: "1.65",
        drawdown: "-12.3%",
        winRate: "75%",
        trades: 234,
        charges: "$310.44",
    },
    {
        type: "detailed",
        date: "2024-01-29",
        totalPL: "+0.85%",
        volatility: "12.3%",
        sharpe: "1.20",
        drawdown: "-2.1%",
        winRate: "68%",
        trades: 145,
        charges: "$310.44",
    },
    {
        type: "detailed",
        date: "2024-01-22",
        totalPL: "+3.20%",
        volatility: "15.7%",
        sharpe: "1.45",
        drawdown: "-5.8%",
        winRate: "72%",
        trades: 89,
        charges: "$310.44",
    },
    {
        type: "detailed",
        date: "2024-01-15",
        totalPL: "+8.70%",
        volatility: "18.4%",
        sharpe: "1.65",
        drawdown: "-12.3%",
        winRate: "75%",
        trades: 234,
        charges: "$310.44",
    },
    {
        type: "detailed",
        date: "2024-01-29",
        totalPL: "+0.25%",
        volatility: "7.3%",
        sharpe: "1.20",
        drawdown: "-3.1%",
        winRate: "48%",
        trades: 145,
        charges: "$320.44",
    },
    {
        type: "detailed",
        date: "2024-01-22",
        totalPL: "+1.20%",
        volatility: "14.7%",
        sharpe: "1.45",
        drawdown: "-7.8%",
        winRate: "64%",
        trades: 34,
        charges: "$310.44",
    },
    {
        type: "detailed",
        date: "2024-01-15",
        totalPL: "+3.70%",
        volatility: "18.4%",
        sharpe: "1.65",
        drawdown: "-2.3%",
        winRate: "70%",
        trades: 254,
        charges: "$310.44",
    },
    {
        type: "detailed",
        date: "2024-01-29",
        totalPL: "+0.85%",
        volatility: "18.3%",
        sharpe: "1.20",
        drawdown: "-2.1%",
        winRate: "68%",
        trades: 145,
        charges: "$310.44",
    },
    {
        type: "detailed",
        date: "2024-01-22",
        totalPL: "+3.10%",
        volatility: "15.7%",
        sharpe: "1.45",
        drawdown: "-5.8%",
        winRate: "72%",
        trades: 59,
        charges: "$300.44",
    },
    {
        type: "detailed",
        date: "2024-01-15",
        totalPL: "+6.70%",
        volatility: "18.4%",
        sharpe: "1.05",
        drawdown: "-12.3%",
        winRate: "71%",
        trades: 234,
        charges: "$308.44",
    },
    {
        type: "detailed",
        date: "2024-01-22",
        totalPL: "+0.80%",
        volatility: "14.3%",
        sharpe: "1.20",
        drawdown: "-2.1%",
        winRate: "46%",
        trades: 175,
        charges: "$456.44",
    },
    {
        type: "detailed",
        date: "2024-01-22",
        totalPL: "+4.80%",
        volatility: "15.7%",
        sharpe: "1.45",
        drawdown: "-1.8%",
        winRate: "43%",
        trades: 98,
        charges: "$300.64",
    },
    {
        type: "detailed",
        date: "2024-01-15",
        totalPL: "+5.70%",
        volatility: "18.4%",
        sharpe: "1.65",
        drawdown: "-12.3%",
        winRate: "72%",
        trades: 234,
        charges: "$310.44",
    },
    {
        type: "detailed",
        date: "2025-01-29",
        totalPL: "+0.85%",
        volatility: "12.3%",
        sharpe: "1.20",
        drawdown: "-2.1%",
        winRate: "68%",
        trades: 145,
        charges: "$310.44",
    },
    {
        type: "detailed",
        date: "2024-01-22",
        totalPL: "+3.10%",
        volatility: "15.7%",
        sharpe: "1.45",
        drawdown: "-5.8%",
        winRate: "72%",
        trades: 89,
        charges: "$330.44",
    },
    {
        type: "detailed",
        date: "2024-01-15",
        totalPL: "+8.70%",
        volatility: "18.4%",
        sharpe: "1.65",
        drawdown: "-12.3%",
        winRate: "72%",
        trades: 234,
        charges: "$310.44",
    },
    {
        type: "detailed",
        date: "2024-01-29",
        totalPL: "+0.85%",
        volatility: "2.3%",
        sharpe: "1.20",
        drawdown: "-2.1%",
        winRate: "68%",
        trades: 145,
        charges: "$310.44",
    },
    {
        type: "detailed",
        date: "2024-01-22",
        totalPL: "+3.20%",
        volatility: "15.7%",
        sharpe: "1.45",
        drawdown: "-5.8%",
        winRate: "52%",
        trades: 89,
        charges: "$310.44",
    },
    {
        type: "detailed",
        date: "2024-01-15",
        totalPL: "+8.70%",
        volatility: "8.4%",
        sharpe: "1.65",
        drawdown: "-12.3%",
        winRate: "75%",
        trades: 234,
        charges: "$310.44",
    },
];

const overviewData: OverviewRow[] = [
    {
        type: "overview",
        date: "2024-01-29",
        realizedPL: "$450.20",
        charges: "$15.22",
        trades: 134,
        netRealizedPL: "+$435.00",
    },
    {
        type: "overview",
        date: "2024-01-22",
        realizedPL: "$210.50",
        charges: "$9.11",
        trades: 89,
        netRealizedPL: "+$201.39",
    },
    {
        type: "overview",
        date: "2025-01-27",
        realizedPL: "$420.20",
        charges: "$15.22",
        trades: 134,
        netRealizedPL: "+$475.00",
    },
    {
        type: "overview",
        date: "2024-01-22",
        realizedPL: "$200.50",
        charges: "$9.11",
        trades: 89,
        netRealizedPL: "+$231.39",
    },
    {
        type: "overview",
        date: "2026-01-27",
        realizedPL: "$450.20",
        charges: "$1.22",
        trades: 130,
        netRealizedPL: "+$445.00",
    },
    {
        type: "overview",
        date: "2025-03-22",
        realizedPL: "$210.50",
        charges: "$9.11",
        trades: 89,
        netRealizedPL: "+$200.39",
    },
    {
        type: "overview",
        date: "2025-01-27",
        realizedPL: "$420.20",
        charges: "$15.22",
        trades: 134,
        netRealizedPL: "+$475.00",
    },
    {
        type: "overview",
        date: "2024-01-22",
        realizedPL: "$200.50",
        charges: "$9.11",
        trades: 79,
        netRealizedPL: "+$231.39",
    },
    {
        type: "overview",
        date: "2024-01-29",
        realizedPL: "$450.20",
        charges: "$15.22",
        trades: 134,
        netRealizedPL: "+$435.00",
    },
    {
        type: "overview",
        date: "2024-01-22",
        realizedPL: "$210.50",
        charges: "$9.11",
        trades: 89,
        netRealizedPL: "+$201.39",
    },
    {
        type: "overview",
        date: "2025-01-27",
        realizedPL: "$420.20",
        charges: "$15.22",
        trades: 134,
        netRealizedPL: "+$475.00",
    },
    {
        type: "overview",
        date: "2024-01-22",
        realizedPL: "$200.50",
        charges: "$9.11",
        trades: 89,
        netRealizedPL: "+$231.39",
    },
    {
        type: "overview",
        date: "2026-01-27",
        realizedPL: "$450.20",
        charges: "$1.22",
        trades: 130,
        netRealizedPL: "+$445.00",
    },
    {
        type: "overview",
        date: "2025-03-22",
        realizedPL: "$210.50",
        charges: "$9.11",
        trades: 89,
        netRealizedPL: "+$200.39",
    },
    {
        type: "overview",
        date: "2025-01-27",
        realizedPL: "$420.20",
        charges: "$15.22",
        trades: 134,
        netRealizedPL: "+$475.00",
    },
    {
        type: "overview",
        date: "2024-01-22",
        realizedPL: "$200.50",
        charges: "$9.11",
        trades: 79,
        netRealizedPL: "+$231.39",
    },
    {
        type: "overview",
        date: "2025-03-22",
        realizedPL: "$210.50",
        charges: "$9.11",
        trades: 89,
        netRealizedPL: "+$200.39",
    },
    {
        type: "overview",
        date: "2025-01-27",
        realizedPL: "$420.20",
        charges: "$15.22",
        trades: 134,
        netRealizedPL: "+$475.00",
    },
    {
        type: "overview",
        date: "2024-01-22",
        realizedPL: "$200.50",
        charges: "$9.11",
        trades: 79,
        netRealizedPL: "+$231.39",
    },
];

// export default function PerformanceMetrics() {
//     // Tabs: detailed | overview
//     const [activeTab, setActiveTab] = useState<"detailed" | "overview">("detailed");
//     // Active data range
//     const [activeRange, setActiveRange] = useState("Weekly");
//     const dataRanges =
//         activeTab === "detailed"
//             ? ["Weekly", "Monthly", "Yearly"]
//             : ["Daily", "Weekly", "Monthly", "Yearly", "Custom"];
//     const [page, setPage] = useState(1);
//     const rowsPerPage = 5;

//     const data: PerformanceRow[] =
//         activeTab === "detailed" ? detailedData : overviewData;

//     const totalPages = Math.ceil(data.length / rowsPerPage);

//     const paginated = data.slice((page - 1) * rowsPerPage, page * rowsPerPage);

//     return (
//         <div className="mt-10 w-full bg-[#EFF4FF] rounded-xl p-6 shadow-sm">
//             {/* Title */}
//             <div className="flex justify-between items-start">
//                 <div>
//                     <h2 className="text-[22px] font-semibold text-[#020817]">
//                         Performance Metrics
//                     </h2>
//                     <p className="text-sm text-[#64748B] mt-1">
//                         Comprehensive breakdown of your strategy’s performance across
//                         different timeframes
//                     </p>
//                 </div>


//             </div>


//             <div className="flex flex-col lg:flex-row justify-between items-center">
//                 {/* Tabs */}
//                 <div className="flex gap-2 mt-5">
//                     <button
//                         onClick={() => {
//                             setActiveTab("detailed");
//                             setPage(1);
//                         }}
//                         className={`px-4 py-2 text-sm rounded-md font-medium transition-all
//             ${activeTab === "detailed"
//                                 ? "bg-[#FCD9A2] text-black shadow"
//                                 : "bg-white text-[#64748B] border"
//                             }`}
//                     >
//                         Detailed
//                     </button>

//                     <button
//                         onClick={() => {
//                             setActiveTab("overview");
//                             setPage(1);
//                         }}
//                         className={`px-4 py-2 text-sm rounded-md font-medium transition-all
//             ${activeTab === "overview"
//                                 ? "bg-[#FCD9A2] text-black shadow"
//                                 : "bg-white text-[#64748B] border"
//                             }`}
//                     >
//                         Overview
//                     </button>
//                 </div>

//                 {/* Button */}
//                 <button className="px-4 py-2 rounded-md bg-[#FCD9A2] border shadow text-sm">
//                     Download P/L Statement
//                 </button>
//             </div>



//             {/* Filters */}
//             <div className="flex justify-between mt-5">
//                 <div className="flex items-center gap-2">
//                     <p className="text-sm">Data range:</p>

//                     {dataRanges.map((label) => (
//                         <button
//                             key={label}
//                             onClick={() => setActiveRange(label)}
//                             className={`px-3 py-1 rounded border border-black/30 text-sm cursor-pointer 
//                 ${activeRange === label
//                                     ? "bg-[#FCD9A2] text-[#020817]"
//                                     : "bg-[#F1F5F9] text-[#64748B]"
//                                 }
//             `}
//                         >
//                             {label}
//                         </button>
//                     ))}
//                 </div>

//                 <div className="w-[200px] flex flex-col gap-1">
//                     <p>Strategy</p>
//                     <Select defaultValue="all">
//                         <SelectTrigger className="bg-white border rounded-md px-3 h-[36px] text-sm w-full">
//                             <SelectValue placeholder="Strategy" />
//                         </SelectTrigger>
//                         <SelectContent>
//                             <SelectItem value="all">All</SelectItem>
//                             <SelectItem value="A">Strategy A</SelectItem>
//                             <SelectItem value="B">Strategy B</SelectItem>
//                             <SelectItem value="C">Strategy C</SelectItem>
//                         </SelectContent>
//                     </Select>
//                 </div>
//             </div>

//             {/* Table */}
//             <div className="mt-5 bg-white rounded-lg p-1">
//                 <Table>
//                     <TableHeader>
//                         <TableRow className="bg-[#F8FAFC]">
//                             {activeTab === "detailed" ? (
//                                 <>
//                                     <TableHead>Date</TableHead>
//                                     <TableHead>Total P/L</TableHead>
//                                     <TableHead>Volatility</TableHead>
//                                     <TableHead>Sharpe Ratio</TableHead>
//                                     <TableHead>Max Drawdown</TableHead>
//                                     <TableHead>Win Rate</TableHead>
//                                     <TableHead>Total Trades</TableHead>
//                                     <TableHead>Charges</TableHead>
//                                 </>
//                             ) : (
//                                 <>
//                                     <TableHead>Date</TableHead>
//                                     <TableHead>Realized P/L</TableHead>
//                                     <TableHead>Charges</TableHead>
//                                     <TableHead>Total Trades</TableHead>
//                                     <TableHead>Net Realized P/L</TableHead>
//                                 </>
//                             )}
//                         </TableRow>
//                     </TableHeader>

//                     <TableBody>
//                         {paginated.map((row, index) => (
//                             <TableRow
//                                 key={index}
//                                 className={index % 2 === 1 ? "bg-[#FFF3E0]" : ""}
//                             >
//                                 <TableCell>{row.date}</TableCell>

//                                 {row.type === "detailed" ? (
//                                     <>
//                                         <TableCell className="text-green-600 font-medium">
//                                             {row.totalPL}
//                                         </TableCell>
//                                         <TableCell>{row.volatility}</TableCell>
//                                         <TableCell>{row.sharpe}</TableCell>
//                                         <TableCell className="text-red-500">{row.drawdown}</TableCell>
//                                         <TableCell>{row.winRate}</TableCell>
//                                         <TableCell>{row.trades.toLocaleString()}</TableCell>
//                                         <TableCell>{row.charges}</TableCell>
//                                     </>
//                                 ) : (
//                                     <>
//                                         <TableCell className="text-green-600 font-medium">
//                                             {row.realizedPL}
//                                         </TableCell>
//                                         <TableCell>{row.charges}</TableCell>
//                                         <TableCell>{row.trades}</TableCell>
//                                         <TableCell className="text-green-600">
//                                             {row.netRealizedPL}
//                                         </TableCell>
//                                     </>
//                                 )}
//                             </TableRow>
//                         ))}
//                     </TableBody>
//                 </Table>
//             </div>

//             {/* Footer */}
//             <div className="mt-4 flex justify-between text-sm text-gray-600">
//                 <p>
//                     Showing {paginated.length} of {data.length} rows.
//                 </p>

//                 <Pagination
//                     currentPage={page}
//                     totalPages={totalPages}
//                     onPageChange={setPage}
//                 />
//             </div>
//         </div>
//     );
// }


export default function PerformanceMetrics() {
    const [activeTab, setActiveTab] = useState<"detailed" | "overview">("detailed");
    const [activeRange, setActiveRange] = useState("Weekly");

    const dataRanges =
        activeTab === "detailed"
            ? ["Weekly", "Monthly", "Yearly"]
            : ["Daily", "Weekly", "Monthly", "Yearly", "Custom"];

    const [page, setPage] = useState(1);
    const rowsPerPage = 5;

    const data: PerformanceRow[] =
        activeTab === "detailed" ? detailedData : overviewData;

    const totalPages = Math.ceil(data.length / rowsPerPage);
    const paginated = data.slice((page - 1) * rowsPerPage, page * rowsPerPage);

    return (
        <div className="mt-10 w-full bg-[#EFF4FF] rounded-xl p-4 md:p-6 shadow-sm">

            {/* TITLE */}
            <div className="flex flex-col gap-2 md:gap-0 md:flex-row md:justify-between md:items-center">
                <div>
                    <h2 className="text-[20px] md:text-[22px] font-semibold text-[#020817]">
                        Performance Metrics
                    </h2>
                    <p className="text-sm text-[#64748B] mt-1 max-w-[600px]">
                        Comprehensive breakdown of your strategy’s performance across different timeframes
                    </p>
                </div>
            </div>

            {/* TABS + DOWNLOAD BUTTON */}
            <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                {/* Tabs */}
                <div className="flex gap-2">
                    <button
                        onClick={() => { setActiveTab("detailed"); setPage(1); }}
                        className={`px-4 py-2 text-sm rounded-md font-medium cursor-pointer transition-all
                            ${activeTab === "detailed"
                                ? "bg-[#FCD9A2] text-black shadow"
                                : "bg-white text-[#64748B] border"
                            }`}
                    >
                        Detailed
                    </button>

                    <button
                        onClick={() => { setActiveTab("overview"); setPage(1); }}
                        className={`px-4 py-2 text-sm rounded-md font-medium cursor-pointer transition-all
                            ${activeTab === "overview"
                                ? "bg-[#FCD9A2] text-black shadow"
                                : "bg-white text-[#64748B] border"
                            }`}
                    >
                        Overview
                    </button>
                </div>

                {/* Download Button */}
                <button className="px-4 py-2 rounded-md bg-[#FCD9A2] border shadow text-sm cursor-pointer w-full sm:w-auto">
                    Download P/L Statement
                </button>
            </div>

            {/* FILTERS */}
            <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                {/* Data Range Buttons */}
                <div className="flex items-center flex-wrap gap-2">
                    <p className="text-sm">Data range:</p>

                    {dataRanges.map((label) => (
                        <button
                            key={label}
                            onClick={() => setActiveRange(label)}
                            className={`px-3 py-1 rounded border border-black/30 text-sm cursor-pointer
                                ${activeRange === label
                                    ? "bg-[#FCD9A2] text-[#020817]"
                                    : "bg-[#F1F5F9] text-[#64748B]"
                                }`}
                        >
                            {label}
                        </button>
                    ))}
                </div>

                {/* Strategy Select */}
                <div className="w-full sm:w-[200px] flex flex-col gap-1">
                    <p className="text-sm">Strategy</p>
                    <Select defaultValue="all">
                        <SelectTrigger className="bg-white border rounded-md px-3 h-[36px] text-sm w-full">
                            <SelectValue placeholder="Strategy" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All</SelectItem>
                            <SelectItem value="A">Strategy A</SelectItem>
                            <SelectItem value="B">Strategy B</SelectItem>
                            <SelectItem value="C">Strategy C</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            {/* TABLE WRAPPER (SCROLLABLE) */}
            <div className="mt-5 bg-white rounded-lg p-2 overflow-x-auto">
                <Table className="min-w-[850px] lg:min-w-full">
                    <TableHeader>
                        <TableRow className="bg-[#F8FAFC]">
                            {activeTab === "detailed" ? (
                                <>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Total P/L</TableHead>
                                    <TableHead>Volatility</TableHead>
                                    <TableHead>Sharpe Ratio</TableHead>
                                    <TableHead>Max Drawdown</TableHead>
                                    <TableHead>Win Rate</TableHead>
                                    <TableHead>Total Trades</TableHead>
                                    <TableHead>Charges</TableHead>
                                </>
                            ) : (
                                <>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Realized P/L</TableHead>
                                    <TableHead>Charges</TableHead>
                                    <TableHead>Total Trades</TableHead>
                                    <TableHead>Net Realized P/L</TableHead>
                                </>
                            )}
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {paginated.map((row, index) => (
                            <TableRow
                                key={index}
                                className={index % 2 === 1 ? "bg-[#FFF3E0]" : ""}
                            >
                                <TableCell>{row.date}</TableCell>

                                {row.type === "detailed" ? (
                                    <>
                                        <TableCell className="text-green-600 font-medium">{row.totalPL}</TableCell>
                                        <TableCell>{row.volatility}</TableCell>
                                        <TableCell>{row.sharpe}</TableCell>
                                        <TableCell className="text-red-500">{row.drawdown}</TableCell>
                                        <TableCell>{row.winRate}</TableCell>
                                        <TableCell>{row.trades.toLocaleString()}</TableCell>
                                        <TableCell>{row.charges}</TableCell>
                                    </>
                                ) : (
                                    <>
                                        <TableCell className="text-green-600 font-medium">{row.realizedPL}</TableCell>
                                        <TableCell>{row.charges}</TableCell>
                                        <TableCell>{row.trades}</TableCell>
                                        <TableCell className="text-green-600">{row.netRealizedPL}</TableCell>
                                    </>
                                )}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            {/* FOOTER */}
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:justify-between text-sm text-gray-600">
                <p>
                    Showing {paginated.length} of {data.length} rows.
                </p>

                <Pagination
                    currentPage={page}
                    totalPages={totalPages}
                    onPageChange={setPage}
                />
            </div>
        </div>
    );
}
