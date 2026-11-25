import type { LucideIcon } from "lucide-react";
import {
  File as FileIcon,
  Folder,
  FolderPlus,
  Inbox,
  Trash2,
} from "lucide-react";
import { useCallback, useState } from "react";
import { CountBadge } from "./badge";
import { IconButton } from "./button";
import { Card } from "./card";
import { Skeleton } from "./skeleton";

interface Item {
  count?: number;
  icon: LucideIcon;
  id: string;
  label: string;
}

const items: Item[] = [
  { id: "documents", label: "Documents", icon: Folder },
  { id: "readme", label: "Readme", icon: FileIcon },
  { id: "inbox", label: "Inbox", icon: Inbox, count: 12 },
  { id: "trash", label: "Trash", icon: Trash2 },
];

function NavItem({
  item,
  active,
  onSelect,
}: {
  active: boolean;
  item: Item;
  onSelect: (id: string) => void;
}) {
  const Icon = item.icon;
  const handleClick = useCallback(() => onSelect(item.id), [onSelect, item.id]);

  return (
    <li>
      <button
        aria-current={active ? "page" : undefined}
        className={`rounded-control flex h-11 w-full items-center gap-3 px-3.5 text-sm font-medium transition-colors ${
          active
            ? "bg-fill-strong text-fg"
            : "text-fg-muted hover:bg-fill hover:text-fg"
        }`}
        onClick={handleClick}
        type="button"
      >
        <Icon className="size-[18px] shrink-0" />
        <span className="flex-1 text-left">{item.label}</span>
        {item.count ? <CountBadge>{item.count}</CountBadge> : null}
      </button>
    </li>
  );
}

export function NavListBlock() {
  const [active, setActive] = useState("documents");

  return (
    <Card className="gap-4">
      <div className="flex items-center justify-between pl-3.5">
        <Skeleton className="w-20" />
        <IconButton icon={FolderPlus} label="New folder" size="sm" />
      </div>
      <ul className="space-y-1">
        {items.map((item) => (
          <NavItem
            active={active === item.id}
            item={item}
            key={item.id}
            onSelect={setActive}
          />
        ))}
      </ul>
    </Card>
  );
}
