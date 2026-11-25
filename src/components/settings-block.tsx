import type { LucideIcon } from "lucide-react";
import { Bell, MapPin, Moon, Wifi } from "lucide-react";
import { useCallback, useState } from "react";
import { Card } from "./card";
import { Switch } from "./switch";

const settings: { icon: LucideIcon; label: string; initial: boolean }[] = [
  { label: "Notifications", icon: Bell, initial: true },
  { label: "Dark mode", icon: Moon, initial: false },
  { label: "Wi-Fi", icon: Wifi, initial: true },
  { label: "Location", icon: MapPin, initial: false },
];

function SettingRow({ icon: Icon, label, initial }: (typeof settings)[number]) {
  const [checked, setChecked] = useState(initial);
  const toggle = useCallback(() => setChecked((v) => !v), []);

  return (
    <li className="flex items-center gap-3">
      <span className="rounded-control bg-fill text-fg-muted flex size-9 shrink-0 items-center justify-center">
        <Icon className="size-[18px]" />
      </span>
      <span className="flex-1 text-sm font-medium">{label}</span>
      <Switch checked={checked} label={label} onToggle={toggle} />
    </li>
  );
}

export function SettingsBlock() {
  return (
    <Card>
      <ul className="space-y-4">
        {settings.map((setting) => (
          <SettingRow key={setting.label} {...setting} />
        ))}
      </ul>
    </Card>
  );
}
