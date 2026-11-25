import type { LucideIcon } from "lucide-react";
import {
  ChevronDown,
  CircleUser,
  CreditCard,
  Keyboard,
  LogOut,
  Settings,
  User,
} from "lucide-react";
import { useCallback, useState } from "react";
import { Button } from "./button";
import { Card } from "./card";

const items: { icon: LucideIcon; label: string }[] = [
  { label: "Profile", icon: User },
  { label: "Settings", icon: Settings },
  { label: "Billing", icon: CreditCard },
  { label: "Shortcuts", icon: Keyboard },
];

const itemClass =
  "flex h-9 w-full items-center gap-3 rounded-[calc(var(--r-control)-4px)] px-2.5 text-left text-sm transition-colors";

export function MenuBlock() {
  const [open, setOpen] = useState(true);
  const toggle = useCallback(() => setOpen((v) => !v), []);

  return (
    <Card className="items-start justify-start">
      <Button
        aria-expanded={open}
        icon={CircleUser}
        iconRight={ChevronDown}
        onClick={toggle}
      >
        Account
      </Button>
      {open ? (
        <div
          className="rounded-control border-border bg-surface -mt-3 w-56 border p-1.5 shadow-lg"
          role="menu"
        >
          {items.map(({ icon: Icon, label }) => (
            <button
              className={`${itemClass} hover:bg-fill`}
              key={label}
              role="menuitem"
              type="button"
            >
              <Icon className="text-fg-muted size-4" />
              {label}
            </button>
          ))}
          <div className="bg-border my-1.5 h-px" />
          <button
            className={`${itemClass} text-danger hover:bg-danger/10`}
            role="menuitem"
            type="button"
          >
            <LogOut className="size-4" />
            Log out
          </button>
        </div>
      ) : null}
    </Card>
  );
}
