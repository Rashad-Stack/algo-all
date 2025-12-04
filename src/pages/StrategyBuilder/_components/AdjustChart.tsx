import Icon from "@/components/Icon";

interface AdjustChartProps {
  data?: {
    level1: { left: "SL" | "TP"; right: "SL" | "TP" };
    level2: Array<{ type: "SL" | "TP"; value?: string }>;
    level3: Array<{ type: "SL" | "TP"; value?: string }>;
    selectedPath?: number[];
    values?: {
      level1?: { left?: string; right?: string };
      level2?: string[];
      level3?: string[];
    };
  };
}

export default function AdjustChart({ data }: AdjustChartProps) {
  // Default data if none provided
  const defaultData = {
    level1: { left: "SL" as const, right: "TP" as const },
    level2: [
      { type: "SL" as const },
      { type: "TP" as const },
      { type: "SL" as const },
      { type: "TP" as const },
    ],
    level3: [
      { type: "SL" as const },
      { type: "TP" as const },
      { type: "SL" as const },
      { type: "TP" as const },
    ],
    selectedPath: [0, 3], // Example: first node in level2, fourth node in level3
    values: {
      level1: { left: "L1-1", right: "L1-2" },
      level2: ["L1-1", "", "", "L1-2"],
      level3: ["", "", "", ""],
    },
  };

  const chartData = data || defaultData;

  // Helper function to get node colors
  const getNodeColors = (type: "SL" | "TP") => {
    return type === "SL"
      ? { bg: "#EFCCCC", text: "#FF5050" }
      : { bg: "#CEF3D8", text: "#2FCA58" };
  };

  // Helper function to determine if node should show value bar
  const shouldShowValueBar = (level: number, index: number) => {
    if (level === 1) return true; // Level 1 always shows bars
    if (level === 2) return index === 0 || index === 3; // Level 2: first and last
    return false; // Level 3: no bars
  };

  return (
    <div className="bg-card relative w-full overflow-hidden rounded-lg">
      <div className="bg-primary/60 flex h-5 w-full items-center justify-end p-4">
        <Icon src="/icons/full-screen.svg" className="size-4" />
      </div>
      <div className="grid place-items-center p-6">
        <svg
          width="70%"
          height="70%"
          viewBox="0 0 229 190"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Connection lines from Figma - keeping original paths */}
          <path
            d="M66.0681 49.5L66.0688 66.7683M39.1667 93.3208C39.1667 93.3208 36.6611 91.7964 44.5689 81.6257C52.4768 71.4551 66.0688 66.7683 66.0688 66.7683M66.0688 66.7683C66.0688 66.7683 82.4188 73.9535 88.1667 81.5934C93.9147 89.2333 92.2015 93.2814 92.2015 93.2814"
            stroke="#6C6C6C"
          />
          <mask id="path-2-inside-1_356_733" fill="white">
            <path d="M65 5C65 2.23858 67.2386 0 70 0H155C157.761 0 160 2.23858 160 5V21C160 23.7614 157.761 26 155 26H70C67.2386 26 65 23.7614 65 21V5Z" />
          </mask>
          <path
            d="M64 5C64 1.68629 66.6863 -1 70 -1H155C158.314 -1 161 1.68629 161 5H159C159 2.79086 157.209 1 155 1H70C67.7909 1 66 2.79086 66 5H64ZM160 26H65H160ZM70 26C66.6863 26 64 23.3137 64 20V5C64 1.68629 66.6863 -1 70 -1V1C67.7909 1 66 2.79086 66 5V21C66 23.7614 67.7909 26 70 26ZM155 -1C158.314 -1 161 1.68629 161 5V20C161 23.3137 158.314 26 155 26C157.209 26 159 23.7614 159 21V5C159 2.79086 157.209 1 155 1V-1Z"
            fill="#6C6C6C"
            mask="url(#path-2-inside-1_356_733)"
          />

          {/* Additional connection paths */}
          <path
            d="M40.0671 117.015L40.0671 134.775M13.165 161.327C13.165 161.327 10.6594 159.803 18.5673 149.632C26.4751 139.461 40.0671 134.775 40.0671 134.775M40.0671 134.775C40.0671 134.775 56.4171 141.96 62.1651 149.6C67.9131 157.24 66.1999 161.288 66.1999 161.288"
            stroke="#6C6C6C"
          />
          <path
            d="M158.067 48.9999L158.068 66.7683M131.166 93.3209C131.166 93.3209 128.66 91.7964 136.568 81.6258C144.476 71.4551 158.068 66.7683 158.068 66.7683M158.068 66.7683C158.068 66.7683 174.418 73.9535 180.166 81.5934C185.914 89.2333 184.201 93.2814 184.201 93.2814"
            stroke="#6C6C6C"
          />
          <path
            d="M185.069 119L185.069 136.772M158.167 163.324C158.167 163.324 155.662 161.8 163.569 151.629C171.477 141.459 185.069 136.772 185.069 136.772M185.069 136.772C185.069 136.772 201.419 143.957 207.167 151.597C212.915 159.237 211.202 163.285 211.202 163.285"
            stroke="#6C6C6C"
          />

          {/* Dynamic Level 1 Nodes */}
          <rect
            x="53"
            y="19"
            width="30"
            height="30"
            rx="5"
            fill={getNodeColors(chartData.level1.left).bg}
          />
          <text
            x="68"
            y="39"
            textAnchor="middle"
            fill={getNodeColors(chartData.level1.left).text}
            fontSize="14"
            fontWeight="bold"
          >
            {chartData.level1.left}
          </text>

          <rect
            x="145"
            y="19"
            width="30"
            height="30"
            rx="5"
            fill={getNodeColors(chartData.level1.right).bg}
          />
          <text
            x="160"
            y="39"
            textAnchor="middle"
            fill={getNodeColors(chartData.level1.right).text}
            fontSize="14"
            fontWeight="bold"
          >
            {chartData.level1.right}
          </text>

          {/* Dynamic Value Bars for Level 1 */}
          {shouldShowValueBar(1, 0) && (
            <g>
              <rect
                x="56"
                y="55"
                width="24"
                height="10"
                rx="3"
                fill="#B8B7B7"
              />
              <text x="68" y="62" textAnchor="middle" fill="black" fontSize="8">
                {chartData.values?.level1?.left || "L1-1"}
              </text>
            </g>
          )}
          {shouldShowValueBar(1, 1) && (
            <g>
              <rect
                x="146"
                y="55"
                width="24"
                height="10"
                rx="3"
                fill="#B8B7B7"
              />
              <text
                x="158"
                y="62"
                textAnchor="middle"
                fill="black"
                fontSize="8"
              >
                {chartData.values?.level1?.right || "L1-1"}
              </text>
            </g>
          )}

          {/* Dynamic Level 2 Nodes */}
          {chartData.level2.map((node, index) => {
            const xPositions = [26, 80, 118, 172];
            const colors = getNodeColors(node.type);
            return (
              <g key={`level2-${index}`}>
                <rect
                  x={xPositions[index]}
                  y="90"
                  width="30"
                  height="30"
                  rx="5"
                  fill={colors.bg}
                />
                <text
                  x={xPositions[index] + 15}
                  y="110"
                  textAnchor="middle"
                  fill={colors.text}
                  fontSize="12"
                  fontWeight="bold"
                >
                  {node.type}
                </text>
                {shouldShowValueBar(2, index) && (
                  <g>
                    <rect
                      x={xPositions[index] + 3}
                      y="125"
                      width="24"
                      height="10"
                      rx="3"
                      fill="#B8B7B7"
                    />
                    <text
                      x={xPositions[index] + 15}
                      y="132"
                      textAnchor="middle"
                      fill="black"
                      fontSize="8"
                    >
                      {chartData.values?.level2?.[index] || "L1-1"}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Dynamic Level 3 Nodes */}
          {chartData.level3.map((node, index) => {
            const xPositions = [0, 54, 145, 199];
            const colors = getNodeColors(node.type);
            return (
              <rect
                key={`level3-${index}`}
                x={xPositions[index]}
                y="157.938"
                width="30"
                height="30"
                rx="5"
                fill={colors.bg}
              />
            );
          })}

          {/* Dynamic Level 3 Text */}
          {chartData.level3.map((node, index) => {
            const xPositions = [15, 69, 160, 214];
            const colors = getNodeColors(node.type);
            return (
              <text
                key={`level3-text-${index}`}
                x={xPositions[index]}
                y="177"
                textAnchor="middle"
                fill={colors.text}
                fontSize="12"
                fontWeight="bold"
              >
                {node.type}
              </text>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
