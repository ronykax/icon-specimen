import type { LucideIcon } from "lucide-react";
import {
  Calendar,
  Heart,
  House,
  LayoutGrid,
  List,
  Plus,
  Search,
  User,
} from "lucide-react";
import { useCallback, useState } from "react";
import { IconButton } from "./button";
import { Card } from "./card";
import { SkeletonText } from "./skeleton";

interface Tab {
  icon: LucideIcon;
  id: string;
  label: string;
}

const views: Tab[] = [
  { id: "grid", label: "Grid", icon: LayoutGrid },
  { id: "list", label: "List", icon: List },
  { id: "calendar", label: "Calendar", icon: Calendar },
];

const navTabs: Tab[] = [
  { id: "home", label: "Home", icon: House },
  { id: "search", label: "Search", icon: Search },
  { id: "saved", label: "Saved", icon: Heart },
  { id: "profile", label: "Profile", icon: User },
];

function SegmentButton({
  tab,
  active,
  onSelect,
}: {
  active: boolean;
  onSelect: (id: string) => void;
  tab: Tab;
}) {
  const Icon = tab.icon;
  const handleClick = useCallback(() => onSelect(tab.id), [onSelect, tab.id]);
  return (
    <button
      aria-pressed={active}
      className={`flex h-8 flex-1 items-center justify-center gap-2 rounded-[calc(var(--r-control)-3px)] text-sm font-medium transition-colors ${
        active ? "bg-surface text-fg shadow-sm" : "text-fg-muted hover:text-fg"
      }`}
      onClick={handleClick}
      type="button"
    >
      <Icon className="size-4" />
      {tab.label}
    </button>
  );
}

function NavTab({
  tab,
  active,
  onSelect,
}: {
  active: boolean;
  onSelect: (id: string) => void;
  tab: Tab;
}) {
  const Icon = tab.icon;
  const handleClick = useCallback(() => onSelect(tab.id), [onSelect, tab.id]);
  return (
    <button
      aria-current={active ? "page" : undefined}
      aria-label={tab.label}
      className={`flex size-10 items-center justify-center transition-colors ${
        active ? "text-accent" : "text-fg-muted hover:text-fg"
      }`}
      onClick={handleClick}
      title={tab.label}
      type="button"
    >
      <Icon className="size-5" />
    </button>
  );
}

export function TabsBlock() {
  const [view, setView] = useState("grid");
  const [page, setPage] = useState("home");

  return (
    <Card>
      <div className="rounded-control bg-fill flex p-1">
        {views.map((tab) => (
          <SegmentButton
            active={view === tab.id}
            key={tab.id}
            onSelect={setView}
            tab={tab}
          />
        ))}
      </div>
      <SkeletonText lines={2} />
      <nav className="rounded-control border-border flex items-center justify-between border px-3 py-1.5">
        {navTabs.slice(0, 2).map((tab) => (
          <NavTab
            active={page === tab.id}
            key={tab.id}
            onSelect={setPage}
            tab={tab}
          />
        ))}
        <IconButton icon={Plus} label="New post" round variant="primary" />
        {navTabs.slice(2).map((tab) => (
          <NavTab
            active={page === tab.id}
            key={tab.id}
            onSelect={setPage}
            tab={tab}
          />
        ))}
      </nav>
    </Card>
  );
}
