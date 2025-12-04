export default function AdjustChart() {
  return (
    <div className="relative h-[400px] w-full rounded-lg border-4 border-orange-300 bg-orange-200 p-6">
      {/* Fullscreen icon */}
      <div className="absolute top-4 right-4">
        <svg
          className="h-4 w-4 text-gray-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
          />
        </svg>
      </div>

      {/* Main content area */}
      <div className="relative h-full w-full rounded bg-gray-50 p-8">
        {/* Central rectangle */}
        <div className="absolute top-12 left-1/2 h-12 w-24 -translate-x-1/2 transform rounded border-2 border-gray-400 bg-white"></div>

        {/* Level 1 - Top row */}
        <div className="absolute top-28 left-1/2 flex -translate-x-1/2 transform gap-32">
          {/* Left side */}
          <div className="relative">
            {/* SL badge */}
            <div className="mb-2 flex h-8 w-8 items-center justify-center rounded bg-red-300 text-xs font-bold text-red-700">
              SL
            </div>
            {/* Connection point */}
            <div className="mx-auto h-4 w-4 rounded-full border-2 border-gray-400 bg-white"></div>
            {/* Curved line to bottom */}
            <svg className="absolute top-12 left-2" width="40" height="40">
              <path
                d="M 8 0 Q 8 20 -24 20"
                stroke="#666"
                strokeWidth="2"
                fill="none"
              />
            </svg>
            <svg className="absolute top-12 left-2" width="40" height="40">
              <path
                d="M 8 0 Q 8 20 40 20"
                stroke="#666"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </div>

          {/* Right side */}
          <div className="relative">
            {/* TP badge */}
            <div className="mb-2 flex h-8 w-8 items-center justify-center rounded bg-green-300 text-xs font-bold text-green-700">
              TP
            </div>
            {/* Connection point */}
            <div className="mx-auto h-4 w-4 rounded-full border-2 border-gray-400 bg-white"></div>
            {/* Curved line to bottom */}
            <svg className="absolute top-12 left-2" width="40" height="40">
              <path
                d="M 8 0 Q 8 20 -24 20"
                stroke="#666"
                strokeWidth="2"
                fill="none"
              />
            </svg>
            <svg className="absolute top-12 left-2" width="40" height="40">
              <path
                d="M 8 0 Q 8 20 40 20"
                stroke="#666"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </div>
        </div>

        {/* Level 2 - Second row */}
        <div className="absolute top-52 left-1/2 flex -translate-x-1/2 transform gap-8">
          {/* SL */}
          <div className="flex h-8 w-8 items-center justify-center rounded bg-red-300 text-xs font-bold text-red-700">
            SL
          </div>
          {/* TP */}
          <div className="flex h-8 w-8 items-center justify-center rounded bg-green-300 text-xs font-bold text-green-700">
            TP
          </div>
          {/* SL */}
          <div className="flex h-8 w-8 items-center justify-center rounded bg-red-300 text-xs font-bold text-red-700">
            SL
          </div>
          {/* TP */}
          <div className="flex h-8 w-8 items-center justify-center rounded bg-green-300 text-xs font-bold text-green-700">
            TP
          </div>
        </div>

        {/* Connection points for level 2 */}
        <div className="absolute top-64 left-1/2 flex -translate-x-1/2 transform gap-8">
          <div className="h-4 w-4 rounded-full border-2 border-gray-400 bg-white"></div>
          <div className="h-4 w-4 rounded-full border-2 border-gray-400 bg-white"></div>
          <div className="h-4 w-4 rounded-full border-2 border-gray-400 bg-white"></div>
          <div className="h-4 w-4 rounded-full border-2 border-gray-400 bg-white"></div>
        </div>

        {/* Level 3 - Bottom row */}
        <div className="absolute top-80 left-1/2 flex -translate-x-1/2 transform gap-16">
          {/* Left pair */}
          <div className="flex gap-4">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-red-300 text-xs font-bold text-red-700">
              SL
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded bg-green-300 text-xs font-bold text-green-700">
              TP
            </div>
          </div>
          {/* Right pair */}
          <div className="flex gap-4">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-red-300 text-xs font-bold text-red-700">
              SL
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded bg-green-300 text-xs font-bold text-green-700">
              TP
            </div>
          </div>
        </div>

        {/* Vertical connecting lines */}
        <div className="absolute top-24 left-1/2 h-40 w-0.5 -translate-x-1/2 transform bg-gray-400"></div>

        {/* Curved connecting lines */}
        <svg className="absolute top-32 left-1/2 h-32 w-64 -translate-x-1/2 transform">
          <path
            d="M 80 20 Q 80 40 32 60"
            stroke="#666"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M 80 20 Q 80 40 128 60"
            stroke="#666"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M 184 20 Q 184 40 136 60"
            stroke="#666"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M 184 20 Q 184 40 232 60"
            stroke="#666"
            strokeWidth="2"
            fill="none"
          />

          <path
            d="M 32 80 Q 32 100 16 120"
            stroke="#666"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M 32 80 Q 32 100 48 120"
            stroke="#666"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M 128 80 Q 128 100 112 120"
            stroke="#666"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M 128 80 Q 128 100 144 120"
            stroke="#666"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M 136 80 Q 136 100 120 120"
            stroke="#666"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M 136 80 Q 136 100 152 120"
            stroke="#666"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M 232 80 Q 232 100 216 120"
            stroke="#666"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M 232 80 Q 232 100 248 120"
            stroke="#666"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      </div>
    </div>
  );
}
