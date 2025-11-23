export default function StandardDeviation() {
  return (
    <div className="bg-card mt-1.5 flex items-center gap-7 rounded-[7px] p-4">
      <div className="flex-1">
        <h2 className="text-base leading-normal font-semibold">
          Standard Deviation
        </h2>

        <table className="mt-4 w-full">
          <thead>
            <tr className="flex items-center justify-between">
              <th className="pr-10 text-sm font-bold text-[#565E6C]">SD</th>
              <th className="text-sm font-bold text-[#565E6C]">Points</th>
              <th className="text-sm font-bold text-[#565E6C]">Price</th>
            </tr>
          </thead>
          <tbody>
            <tr className="flex items-center justify-between">
              <td className="text-sm font-normal">1 SD</td>
              <td className="text-sm font-normal">531.6 (2.1%)</td>
              <td className="text-sm font-normal">
                <span>24238.9</span>
                <br />
                <span>24238.9</span>
              </td>
            </tr>

            <tr className="flex items-center justify-between">
              <td className="text-sm font-normal">2 SD</td>
              <td className="text-sm font-normal">531.6 (2.1%)</td>
              <td className="text-sm font-normal">
                <span>24238.9</span>
                <br />
                <span>24238.9</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="bg-primary/50 h-32 w-1.5 rounded-full" />
    </div>
  );
}
