import type { LucideIcon } from "lucide-react";
import {
  CircleCheck,
  CircleX,
  Info,
  RotateCcw,
  TriangleAlert,
  X,
} from "lucide-react";
import { useCallback, useState } from "react";
import { Button, IconButton } from "./button";
import { Card } from "./card";
import { Skeleton } from "./skeleton";

interface Alert {
  icon: LucideIcon;
  id: string;
  label: string;
  tone: string;
}

const initialAlerts: Alert[] = [
  { id: "info", label: "Info", icon: Info, tone: "bg-info/10 text-info" },
  {
    id: "success",
    label: "Success",
    icon: CircleCheck,
    tone: "bg-success/10 text-success",
  },
  {
    id: "warning",
    label: "Warning",
    icon: TriangleAlert,
    tone: "bg-warning/10 text-warning",
  },
  {
    id: "error",
    label: "Error",
    icon: CircleX,
    tone: "bg-danger/10 text-danger",
  },
];

function AlertRow({
  alert,
  onDismiss,
}: {
  alert: Alert;
  onDismiss: (id: string) => void;
}) {
  const Icon = alert.icon;
  const handleDismiss = useCallback(
    () => onDismiss(alert.id),
    [onDismiss, alert.id]
  );

  return (
    <li
      aria-label={alert.label}
      className={`rounded-control flex items-center gap-3 py-2 pr-2 pl-3.5 ${alert.tone}`}
    >
      <Icon className="size-5 shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton className="w-3/4" variant="tinted" />
      </div>
      <IconButton
        className="text-current hover:bg-transparent hover:opacity-70"
        icon={X}
        label="Dismiss"
        onClick={handleDismiss}
        size="sm"
      />
    </li>
  );
}

export function AlertsBlock() {
  const [alerts, setAlerts] = useState(initialAlerts);

  const dismiss = useCallback(
    (id: string) => setAlerts((list) => list.filter((a) => a.id !== id)),
    []
  );
  const restore = useCallback(() => setAlerts(initialAlerts), []);

  return (
    <Card>
      {alerts.length > 0 ? (
        <ul className="space-y-2">
          {alerts.map((alert) => (
            <AlertRow alert={alert} key={alert.id} onDismiss={dismiss} />
          ))}
        </ul>
      ) : (
        <Button className="self-center" icon={RotateCcw} onClick={restore}>
          Restore
        </Button>
      )}
    </Card>
  );
}
