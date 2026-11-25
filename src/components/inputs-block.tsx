import { Calendar, Mail } from "lucide-react";
import { Card } from "./card";
import { Input } from "./input";
import { Skeleton } from "./skeleton";

export function InputsBlock() {
  return (
    <Card>
      <div className="space-y-3">
        <Skeleton className="w-24" />
        <Input icon={Calendar} placeholder="Enter a date…" />
      </div>
      <div className="space-y-3">
        <Skeleton className="w-20" />
        <Input icon={Mail} placeholder="Enter an email…" type="email" />
      </div>
    </Card>
  );
}
