import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";

import Icon from "@/components/Icon";
import { faker } from "@faker-js/faker";
import ExpiryDate from "./ExpiryDate";
import TargetSlider from "./TargetSlider";

export default function StrategyChart() {
  return (
    <div className="bg-card w-full rounded-lg border p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h3 className="text-sm font-semibold">
            NIFTY <span className="text-sm font-semibold">24788.35</span>
            <span className="ml-2 text-[11px] font-normal text-red-500">
              -0.5%
            </span>
          </h3>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Icon src="/icons/expiry.svg" />
            <span className="text-[11px] font-normal text-[#8C8D8B]">
              On Expiry
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Icon src="/icons/target-date.svg" />
            <span className="text-[11px] font-normal text-[#8C8D8B]">
              On Target Date
            </span>
          </div>
        </div>
      </div>

      {/* Current Price Indicator */}
      <div className="text-center">
        <span className="text-symbol-xs rounded-full bg-[#F7F7F7] px-2.5 py-1.5 leading-5 font-normal">
          Current Price: 22000
        </span>
      </div>

      {/* Chart */}
      <div className="relative h-96 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 20, right: 30, left: 60, bottom: 60 }}
          >
            {/* Gradient Definitions */}
            <defs>
              <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22c55e" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#22c55e" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="lossGradient" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#ef4444" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#ef4444" stopOpacity={0.1} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />

            {/* X Axis */}
            <XAxis
              dataKey="strike"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#666" }}
              domain={["dataMin", "dataMax"]}
              type="number"
              scale="linear"
            />

            {/* Y Axis */}
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#666" }}
              domain={[-200, 400]}
              label={{
                value: "Profit / Loss",
                angle: -90,
                position: "insideLeft",
                style: { textAnchor: "middle", fontSize: 11, fill: "#666" },
              }}
            />

            {/* Zero Reference Line */}
            <ReferenceLine
              y={0}
              stroke="#9ca3af"
              strokeWidth={1}
              strokeDasharray="2 2"
            />

            {/* Current Price Vertical Line */}
            <ReferenceLine
              x={22000}
              stroke="#6b7280"
              strokeWidth={1.5}
              strokeDasharray="4 2"
            />

            {/* Loss Area (Red) */}
            <Area
              type="monotone"
              dataKey="profitNegative"
              stroke="none"
              fill="url(#lossGradient)"
              fillOpacity={1}
              stackId="1"
            />

            {/* Profit Area (Green) */}
            <Area
              type="monotone"
              dataKey="profitPositive"
              stroke="none"
              fill="url(#profitGradient)"
              fillOpacity={1}
              stackId="1"
            />

            {/* On Expiry Line (Green) */}
            <Line
              type="linear"
              dataKey="profit"
              stroke="#10b981"
              strokeWidth={3}
              dot={false}
              activeDot={{
                r: 5,
                fill: "#10b981",
                strokeWidth: 2,
                stroke: "#fff",
              }}
            />

            {/* On Target Date Line (Blue) - with slight curve simulation */}
            <Line
              type="monotone"
              dataKey="profit"
              stroke="#3b82f6"
              strokeWidth={2.5}
              dot={false}
              activeDot={{
                r: 4,
                fill: "#3b82f6",
                strokeWidth: 1,
                stroke: "#fff",
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* X-Axis Label */}
      <div className="text-end">
        <span className="text-symbol-xs font-normal text-[#8C8D8B]">
          NIFTY Strike Price
        </span>
      </div>

      {/* Projected Profit Badge */}
      <div className="mt-[27px] flex justify-center">
        <div className="rounded-full bg-[#8BE2A3] px-[13.7px] py-1 text-[11px] leading-5 font-normal">
          Projected Profit: 112 (+0.07%)
        </div>
      </div>

      <TargetSlider />
      <ExpiryDate />
    </div>
  );
}

const strikes: number[] = (() => {
  const arr: number[] = [];
  for (let s = 20900; s <= 21900; s += 100) arr.push(s);
  arr.push(21950);
  arr.push(22000);
  arr.push(22050);
  for (let s = 22100; s <= 23100; s += 100) arr.push(s);
  return arr;
})();

const data = strikes.map((strike) => {
  let profit: number;

  if (strike <= 21900) {
    // mostly constant small loss around -130 with slight randomness
    profit = -130 + faker.number.int({ min: -10, max: 10 });
  } else if (strike === 21950) {
    profit = -80 + faker.number.int({ min: -10, max: 10 });
  } else if (strike === 22000) {
    profit = 0;
  } else if (strike === 22050) {
    profit = 80 + faker.number.int({ min: -15, max: 15 });
  } else {
    // ramp up after 22100, cap at ~330
    const base = 180 + Math.round(((strike - 22100) / 100) * 100);
    profit = Math.min(330, base + faker.number.int({ min: -20, max: 20 }));
  }

  const profitPositive = profit > 0 ? profit : 0;
  const profitNegative = profit < 0 ? profit : 0;

  return { strike, profit, profitPositive, profitNegative };
});
