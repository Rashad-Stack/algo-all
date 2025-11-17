import { Checkbox } from "@/components/ui/checkbox";
import { type ColumnDef } from "@tanstack/react-table";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type TStrategy = {
  id: number;
  bs: "B" | "S";
  expiry: string;
  strike: number;
  type: "CE" | "PE";
  lots: number;
  price: number;
  tradeCharges: number;
  entryTime: string;
  exitTime: string;
};

export const columns: ColumnDef<TStrategy>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "bs",
    header: "B/S",
  },
  {
    accessorKey: "expiry",
    header: "Expiry",
  },
  {
    accessorKey: "strike",
    header: "Strike",
  },
  {
    accessorKey: "type",
    header: "Type",
  },
  {
    accessorKey: "lots",
    header: "Lots",
  },
  {
    accessorKey: "price",
    header: "Price",
  },
  {
    accessorKey: "tradeCharges",
    header: "Trade Charges",
  },
  {
    accessorKey: "entryTime",
    header: "Entry Time",
  },
  {
    accessorKey: "exitTime",
    header: "Exit Time",
  },
];

export const strategies: TStrategy[] = Array.from({ length: 10 }).map(
  (_, index) => ({
    id: index + 1,
    bs: index % 2 === 0 ? "B" : "S",
    expiry: "29 May",
    strike: 2500 + index * 100,
    type: index % 2 === 0 ? "CE" : "PE",
    lots: 1 + (index % 3),
    price: 100 + index * 10,
    tradeCharges: 5 + index,
    entryTime: "12:18 PM",
    exitTime: "12:18 PM",
  }),
);
