import useModal from "@/components/Modal/useModal";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Limit() {
  const { open, getParams } = useModal();
  const limitParam = getParams("limit");
  const currentLimit = limitParam ? limitParam : "15";

  const handleLimitChange = (value: string) => {
    open([
      {
        modalId: "limit",
        openId: value,
      },
    ]);
  };

  return (
    <div className="flex items-center gap-7.5">
      <p className="text-symbol-xs font-medium">Rows per page</p>

      <Select onValueChange={handleLimitChange} defaultValue={currentLimit}>
        <SelectTrigger className="bg-card h-[20.077px] cursor-pointer">
          <SelectValue placeholder="15" />
        </SelectTrigger>
        <SelectContent className="bg-card">
          <SelectItem value="15" className="cursor-pointer">
            15
          </SelectItem>
          <SelectItem value="30" className="cursor-pointer">
            30
          </SelectItem>
          <SelectItem value="50" className="cursor-pointer">
            50
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
