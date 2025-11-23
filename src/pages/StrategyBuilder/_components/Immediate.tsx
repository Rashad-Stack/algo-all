import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";

export default function Immediate() {
  const [active, setActive] = useState<boolean>(false);

  return (
    <div className="flex items-center gap-2">
      <Label>Immediate</Label>
      <Switch
        checked={active}
        onCheckedChange={setActive}
        className="h-3 w-7 cursor-pointer"
      />
    </div>
  );
}
