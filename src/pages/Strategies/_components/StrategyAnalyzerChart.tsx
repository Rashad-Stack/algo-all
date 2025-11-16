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

const data = [
  { strike: 20900, profit: -130, profitPositive: 0, profitNegative: -130 },
  { strike: 21000, profit: -130, profitPositive: 0, profitNegative: -130 },
  { strike: 21100, profit: -130, profitPositive: 0, profitNegative: -130 },
  { strike: 21200, profit: -130, profitPositive: 0, profitNegative: -130 },
  { strike: 21300, profit: -130, profitPositive: 0, profitNegative: -130 },
  { strike: 21400, profit: -130, profitPositive: 0, profitNegative: -130 },
  { strike: 21500, profit: -130, profitPositive: 0, profitNegative: -130 },
  { strike: 21600, profit: -130, profitPositive: 0, profitNegative: -130 },
  { strike: 21700, profit: -130, profitPositive: 0, profitNegative: -130 },
  { strike: 21800, profit: -130, profitPositive: 0, profitNegative: -130 },
  { strike: 21900, profit: -130, profitPositive: 0, profitNegative: -130 },
  { strike: 21950, profit: -80, profitPositive: 0, profitNegative: -80 },
  { strike: 22000, profit: 0, profitPositive: 0, profitNegative: 0 },
  { strike: 22050, profit: 80, profitPositive: 80, profitNegative: 0 },
  { strike: 22100, profit: 180, profitPositive: 180, profitNegative: 0 },
  { strike: 22200, profit: 280, profitPositive: 280, profitNegative: 0 },
  { strike: 22300, profit: 330, profitPositive: 330, profitNegative: 0 },
  { strike: 22400, profit: 330, profitPositive: 330, profitNegative: 0 },
  { strike: 22500, profit: 330, profitPositive: 330, profitNegative: 0 },
  { strike: 22600, profit: 330, profitPositive: 330, profitNegative: 0 },
  { strike: 22700, profit: 330, profitPositive: 330, profitNegative: 0 },
  { strike: 22800, profit: 330, profitPositive: 330, profitNegative: 0 },
  { strike: 22900, profit: 330, profitPositive: 330, profitNegative: 0 },
  { strike: 23000, profit: 330, profitPositive: 330, profitNegative: 0 },
  { strike: 23100, profit: 330, profitPositive: 330, profitNegative: 0 },
];

export default function StrategyAnalyzerChart() {
  return (
    <div className="w-full rounded-lg border bg-white p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h3 className="text-lg font-medium text-gray-900">
            NIFTY <span className="text-gray-600">24788.35</span>
            <span className="ml-2 text-sm text-red-500">-0.5%</span>
          </h3>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="h-0.5 w-4 rounded bg-green-500"></div>
            <span className="text-sm text-gray-600">On Expiry</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-0.5 w-4 rounded bg-blue-500"></div>
            <span className="text-sm text-gray-600">On Target Date</span>
          </div>
        </div>
      </div>

      {/* Current Price Indicator */}
      <div className="mb-4 text-center">
        <span className="rounded bg-gray-100 px-3 py-1 text-sm text-gray-600">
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
      <div className="mt-2 text-center">
        <span className="text-sm font-medium text-gray-600">
          NIFTY Strike Price
        </span>
      </div>

      {/* Projected Profit Badge */}
      <div className="mt-6 flex justify-center">
        <div className="rounded-full bg-green-500 px-6 py-2 text-sm font-medium text-white shadow-lg">
          Projected Profit: 112 (+0.07%)
        </div>
      </div>
    </div>
  );
}
