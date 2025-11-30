import goUp from "../../../icons2/goup.svg";
import goDown from "../../../icons2/godown.svg";
import dollarsign from "../../../icons2/dollarsign.svg";
import percentage from "../../../icons2/percentage.svg";
import strategyIcon from "../../../icons2/strategyIcon.png";

import {
    Tabs,
    TabsList,
    TabsTrigger,
    TabsContent,
} from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import {
    AreaChart,
    Area,
    XAxis,
    CartesianGrid,
    YAxis,
} from "recharts";

import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent
} from "@/components/ui/chart";

import PerformanceMetrics from "./PerformanceMetrics";


// ================== DATA TYPE ==================
interface ChartPoint {
    date: string;
    strategy: number;
    index: number;
}

// ⭐ NEW WAVY DATA
const data: ChartPoint[] = [
    { date: "2025-06-01", strategy: 9800, index: 9900 },
    { date: "2025-06-03", strategy: 10050, index: 10090 },
    { date: "2025-06-05", strategy: 9750, index: 10240 },
    { date: "2025-06-07", strategy: 10200, index: 10410 },
    { date: "2025-06-10", strategy: 9900, index: 10650 },
    { date: "2025-06-13", strategy: 10350, index: 10520 },
    { date: "2025-06-17", strategy: 10100, index: 10480 },
    { date: "2025-06-21", strategy: 10400, index: 10740 },
    { date: "2025-06-25", strategy: 9950, index: 10800 },
    { date: "2025-06-29", strategy: 10500, index: 11000 },
];


// ================== CARD ==================
interface CardProps {
    title: string;
    value: string | number;
    subtitle?: string;
    icon: string;
    valueClass?: string;
    textcolor?: string;
}

const Card = ({
    title,
    value,
    subtitle,
    icon,
    valueClass = "",
    textcolor = "",
}: CardProps) => {
    return (
        <div className="
            bg-white rounded-2xl 
            p-4 sm:p-5 lg:p-6 
            shadow-sm flex flex-col gap-2 
            w-full
        ">
            <div className="flex items-center justify-between">
                <p className="text-[#4B5563] text-xs sm:text-sm md:text-[14px] font-medium">
                    {title}
                </p>

                <div className={`${valueClass} p-2 sm:p-2.5 rounded-lg flex items-center justify-center`}>
                    <img src={icon} alt="icon" className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
            </div>

            <p
                className={`${textcolor} 
                text-[18px] sm:text-[20px] md:text-[22px] xl:text-[24px] 
                font-semibold`}
            >
                {value}
            </p>

            <p className="text-[#6B7280] text-[11px] sm:text-[12px]">
                {subtitle}
            </p>
        </div>
    );
};


// ================== CUSTOM X AXIS TICK ==================
interface CustomTickProps {
    x: number;
    y: number;
    index: number;
    payload: {
        value: string | number;
        offset?: number;
    };
}

const CustomXAxisTick = ({ x, y, payload, index }: CustomTickProps) => {
    return (
        <text
            x={index === 0 ? x + 24 : x}
            y={y + 15}
            fill="#94A3B8"
            fontSize={12}
            textAnchor="middle"
        >
            {payload.value}
        </text>
    );
};


// ================== MAIN COMPONENT ==================
export default function Performance() {
    return (
        <div className="w-full p-6">

            {/* Cards */}
            <div className="
                grid 
                grid-cols-1 
                sm:grid-cols-2 
                lg:grid-cols-4 
                gap-4 sm:gap-5 lg:gap-6
            ">
                <Card title="Margin Deployed" value="$13,200" subtitle="Current value" icon={dollarsign} valueClass="bg-[#EFF6FF]" textcolor="text-[#2563EB]" />
                <Card title="Total Returns" value="+8.7%" subtitle="Overall performance" icon={goUp} valueClass="bg-[#F0FDF4]" textcolor="text-[#16A34A]" />
                <Card title="Total Charges" value="$1.65" subtitle="Overall charges" icon={percentage} valueClass="bg-[#F5F5F6]" textcolor="text-[#344054]" />
                <Card title="Net Total Returns" value="-12.3%" subtitle="Overall net performance" icon={goDown} valueClass="bg-[#FFEDED]" textcolor="text-[#EA580C]" />
            </div>

            {/* Strategy Section */}
            <div className="w-full rounded-xl py-12 px-3 sm:px-4 md:px-6">
                <div className="flex flex-col sm:flex-row justify-between mb-6 gap-2">
                    <div>
                        <h2 className="text-[18px] md:text-[20px] font-semibold flex items-center gap-2">
                            <img src={strategyIcon} className="w-5 h-5" />
                            Strategy Performance
                        </h2>
                        <p className="text-[#6B7280] text-sm md:text-base">
                            Track your strategy's cumulative returns over time
                        </p>
                    </div>
                </div>

                <Tabs defaultValue="overall" className="w-full mb-4">
                    <TabsList className="flex gap-2 bg-white p-1 rounded-lg w-full sm:w-[200px] shadow-sm cursor-pointer">
                        <TabsTrigger value="overall" className="flex-1 cursor-pointer data-[state=active]:bg-[#FCD9A2] data-[state=active]:text-black rounded-md py-2 text-sm">
                            Overall
                        </TabsTrigger>

                        <TabsTrigger value="strategy" className="flex-1 cursor-pointer data-[state=active]:bg-[#FCD9A2] data-[state=active]:text-black rounded-md py-2 text-sm">
                            Strategy
                        </TabsTrigger>
                    </TabsList>

                    {/* ================= OVERALL TAB ================= */}
                    <TabsContent value="overall" className="mt-4">
                        <div className="bg-white rounded-xl p-4 shadow-sm">

                            <div className="
                                flex flex-wrap 
                                justify-start md:justify-between 
                                items-center 
                                gap-4 
                                mb-4 
                                px-1 sm:px-4
                            ">
                                <div className="flex items-center flex-wrap gap-3 cursor-pointer">
                                    <Switch id="compare-index" />
                                    <label htmlFor="compare-index" className="text-sm text-[#4B5563]">
                                        Compare with Index
                                    </label>

                                    <Select defaultValue="NIFTY">
                                        <SelectTrigger className="w-[120px] cursor-pointer h-[36px] bg-white border rounded-md px-2 text-sm">
                                            <SelectValue placeholder="Select" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="NIFTY">NIFTY</SelectItem>
                                            <SelectItem value="SENSEX">SENSEX</SelectItem>
                                            <SelectItem value="BANKNIFTY">BANKNIFTY</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <Tabs defaultValue="1M" className="w-full sm:w-auto">
                                    <TabsList className="flex gap-2 bg-[#F1F5F9] p-1 rounded-lg overflow-auto scrollbar-hide cursor-pointer">
                                        {["1D", "1W", "1M", "1Y"].map((t) => (
                                            <TabsTrigger
                                                key={t}
                                                value={t}
                                                className="
                                                    px-4 py-1 text-xs rounded-lg 
                                                    text-[#64748B] cursor-pointer
                                                    whitespace-nowrap
                                                    data-[state=active]:bg-white 
                                                    data-[state=active]:text-[#020817]
                                                "
                                            >
                                                {t}
                                            </TabsTrigger>
                                        ))}
                                    </TabsList>
                                </Tabs>
                            </div>

                            {/* ⭐ Chart */}
                            <div className="w-full overflow-x-auto scrollbar-hide">
                                <div className="min-w-[700px] md:min-w-full">

                                    <ChartContainer
                                        className="w-full h-[300px] md:h-[350px] xl:h-[420px] 2xl:h-[460px]"
                                        config={{
                                            strategy: { label: "Portfolio Value", color: "#1E3A8A" },
                                            index: { label: "NIFTY", color: "#6B7280" }
                                        }}
                                    >
                                        <AreaChart data={data} margin={{ left: 12, right: 12, top: 20 }}>
                                            <defs>
                                                <linearGradient id="chartBackground" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="rgba(59,130,246,0.18)" />
                                                    <stop offset="95%" stopColor="rgba(59,130,246,0)" />
                                                </linearGradient>

                                                <linearGradient id="betweenIndexStrategy" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="rgba(100,116,139,0.12)" />
                                                    <stop offset="95%" stopColor="rgba(100,116,139,0)" />
                                                </linearGradient>
                                            </defs>

                                            <CartesianGrid strokeDasharray="3 3" vertical horizontal stroke="#E5E7EB" />

                                            <YAxis
                                                axisLine={false}
                                                tickLine={false}
                                                tickMargin={8}
                                                stroke="#94A3B8"
                                                tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
                                            />

                                            <XAxis
                                                dataKey="date"
                                                axisLine={false}
                                                tickLine={false}
                                                tickMargin={8}
                                                stroke="#94A3B8"
                                                tick={(props) => <CustomXAxisTick {...props} />}
                                            />

                                            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />

                                            <Area
                                                type="natural"
                                                dataKey="strategy"
                                                fill="url(#chartBackground)"
                                                stroke="none"
                                            />

                                            {/* ⭐ removed baseline (invalid in Recharts) */}
                                            <Area
                                                type="natural"
                                                dataKey="index"
                                                fill="url(#betweenIndexStrategy)"
                                                stroke="none"
                                                connectNulls
                                                isAnimationActive={false}
                                            />

                                            <Area type="natural" dataKey="index" stroke="#4B5563" strokeWidth={2} fill="none" dot={false} />
                                            <Area type="natural" dataKey="strategy" stroke="#2563EB" strokeWidth={2} fill="none" dot={false} />
                                        </AreaChart>
                                    </ChartContainer>

                                </div>
                            </div>
                        </div>
                    </TabsContent>

                    {/* ================= STRATEGY TAB ================= */}
                    <TabsContent value="strategy" className="mt-4">
                        <div className="bg-white rounded-xl p-4 shadow-sm">

                            <div className="
                                flex flex-col lg:flex-row 
                                justify-between 
                                gap-4 mb-4
                                px-1 sm:px-4
                            ">
                                <div className="flex items-center gap-3 cursor-pointer">
                                    <Select>
                                        <SelectTrigger className="w-[180px] h-[36px] bg-white border rounded-md px-3 text-sm cursor-pointer">
                                            <SelectValue placeholder="Select a Strategy" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="strategy1">Strategy A</SelectItem>
                                            <SelectItem value="strategy2">Strategy B</SelectItem>
                                            <SelectItem value="strategy3">Strategy C</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="flex items-center flex-wrap gap-6">
                                    <div className="flex items-center gap-3 cursor-pointer">
                                        <Switch id="compare-index-strategy" />
                                        <label htmlFor="compare-index-strategy" className="text-sm text-[#4B5563]">
                                            Compare with Index
                                        </label>

                                        <Select defaultValue="NIFTY">
                                            <SelectTrigger className="w-[120px] h-[36px] bg-white border rounded-md px-2 text-sm cursor-pointer">
                                                <SelectValue placeholder="Select" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="NIFTY">NIFTY</SelectItem>
                                                <SelectItem value="SENSEX">SENSEX</SelectItem>
                                                <SelectItem value="BANKNIFTY">BANKNIFTY</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <Tabs defaultValue="1M" className="w-full sm:w-auto">
                                        <TabsList className="flex gap-2 overflow-auto bg-[#F1F5F9] p-1 rounded-lg scrollbar-hide cursor-pointer">
                                            {["1D", "1W", "1M", "1Y"].map((t) => (
                                                <TabsTrigger
                                                    key={t}
                                                    value={t}
                                                    className="px-4 py-1 text-xs rounded-lg text-[#64748B] cursor-pointer whitespace-nowrap data-[state=active]:bg-white data-[state=active]:text-[#020817]"
                                                >
                                                    {t}
                                                </TabsTrigger>
                                            ))}
                                        </TabsList>
                                    </Tabs>
                                </div>
                            </div>

                            {/* ⭐ Chart */}
                            <div className="w-full overflow-x-auto scrollbar-hide">
                                <div className="min-w-[700px] md:min-w-full">

                                    <ChartContainer
                                        className="w-full h-[300px] md:h-[350px] xl:h-[420px] 2xl:h-[460px]"
                                        config={{
                                            strategy: { label: "Portfolio Value", color: "#1E3A8A" },
                                            index: { label: "NIFTY", color: "#6B7280" }
                                        }}
                                    >
                                        <AreaChart data={data} margin={{ left: 12, right: 12, top: 20 }}>
                                            <defs>
                                                <linearGradient id="chartBackground" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="rgba(59,130,246,0.18)" />
                                                    <stop offset="95%" stopColor="rgba(59,130,246,0)" />
                                                </linearGradient>

                                                <linearGradient id="betweenIndexStrategy" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="rgba(100,116,139,0.12)" />
                                                    <stop offset="95%" stopColor="rgba(100,116,139,0)" />
                                                </linearGradient>
                                            </defs>

                                            <CartesianGrid strokeDasharray="3 3" vertical horizontal stroke="#E5E7EB" />

                                            <YAxis
                                                axisLine={false}
                                                tickLine={false}
                                                tickMargin={8}
                                                stroke="#94A3B8"
                                                tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
                                            />

                                            <XAxis
                                                dataKey="date"
                                                axisLine={false}
                                                tickLine={false}
                                                tickMargin={8}
                                                stroke="#94A3B8"
                                                tick={(props) => <CustomXAxisTick {...props} />}
                                            />

                                            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />

                                            <Area type="natural" dataKey="strategy" fill="url(#chartBackground)" stroke="none" />

                                            {/* ⭐ FIXED — removed invalid baseline logic */}
                                            <Area
                                                type="natural"
                                                dataKey="index"
                                                fill="url(#betweenIndexStrategy)"
                                                stroke="none"
                                                connectNulls
                                                isAnimationActive={false}
                                            />

                                            <Area type="natural" dataKey="index" stroke="#4B5563" strokeWidth={2} fill="none" dot={false} />
                                            <Area type="natural" dataKey="strategy" stroke="#2563EB" strokeWidth={2} fill="none" dot={false} />
                                        </AreaChart>
                                    </ChartContainer>

                                </div>
                            </div>

                        </div>
                    </TabsContent>
                </Tabs>
            </div>

            {/* Performance Metrics */}
            <PerformanceMetrics />
        </div>
    );
}
