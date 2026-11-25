import type { LucideIcon } from "lucide-react";
import {
  AlignCenterHorizontal,
  AlignCenterVertical,
  AlignEndHorizontal,
  AlignEndVertical,
  AlignStartHorizontal,
  AlignStartVertical,
  Circle,
  Eye,
  EyeOff,
  Frame,
  Hand,
  Image as ImageIcon,
  Lock,
  LockOpen,
  MousePointer2,
  PenTool,
  Square,
  Type,
} from "lucide-react";
import { useCallback, useState } from "react";
import { IconButton } from "./button";
import { Card } from "./card";
import { Skeleton } from "./skeleton";

interface Tool {
  icon: LucideIcon;
  id: string;
  label: string;
}

const tools: Tool[] = [
  { id: "move", label: "Move", icon: MousePointer2 },
  { id: "hand", label: "Hand", icon: Hand },
  { id: "frame", label: "Frame", icon: Frame },
  { id: "rectangle", label: "Rectangle", icon: Square },
  { id: "ellipse", label: "Ellipse", icon: Circle },
  { id: "pen", label: "Pen", icon: PenTool },
  { id: "text", label: "Text", icon: Type },
  { id: "image", label: "Image", icon: ImageIcon },
];

const alignments: Tool[] = [
  { id: "left", label: "Align left", icon: AlignStartVertical },
  {
    id: "center-x",
    label: "Align horizontal centers",
    icon: AlignCenterVertical,
  },
  { id: "right", label: "Align right", icon: AlignEndVertical },
  { id: "top", label: "Align top", icon: AlignStartHorizontal },
  {
    id: "center-y",
    label: "Align vertical centers",
    icon: AlignCenterHorizontal,
  },
  { id: "bottom", label: "Align bottom", icon: AlignEndHorizontal },
];

const layers: { icon: LucideIcon; id: string; width: string }[] = [
  { id: "frame", icon: Frame, width: "w-24" },
  { id: "heading", icon: Type, width: "w-32" },
  { id: "photo", icon: ImageIcon, width: "w-20" },
  { id: "shape", icon: Square, width: "w-28" },
];

function ToolButton({
  tool,
  active,
  onSelect,
}: {
  active: boolean;
  onSelect: (id: string) => void;
  tool: Tool;
}) {
  const handleClick = useCallback(() => onSelect(tool.id), [onSelect, tool.id]);
  return (
    <IconButton
      aria-pressed={active}
      icon={tool.icon}
      label={tool.label}
      onClick={handleClick}
      variant={active ? "primary" : "ghost"}
    />
  );
}

function LayerRow({
  icon: Icon,
  width,
  selected,
}: {
  icon: LucideIcon;
  selected: boolean;
  width: string;
}) {
  const [visible, setVisible] = useState(true);
  const [locked, setLocked] = useState(false);
  const toggleVisible = useCallback(() => setVisible((v) => !v), []);
  const toggleLocked = useCallback(() => setLocked((v) => !v), []);

  return (
    <li
      className={`rounded-control flex h-9 items-center gap-3 pr-1 pl-3 ${
        selected ? "bg-fill" : ""
      }`}
    >
      <Icon className="text-fg-muted size-4 shrink-0" />
      <div className="flex-1">
        <Skeleton
          className={`${width} ${visible ? "" : "opacity-40"}`}
          variant={selected ? "strong" : "fill"}
        />
      </div>
      <IconButton
        icon={visible ? Eye : EyeOff}
        label={visible ? "Hide layer" : "Show layer"}
        onClick={toggleVisible}
        size="sm"
      />
      <IconButton
        icon={locked ? Lock : LockOpen}
        label={locked ? "Unlock layer" : "Lock layer"}
        onClick={toggleLocked}
        size="sm"
      />
    </li>
  );
}

export function DesignToolBlock() {
  const [tool, setTool] = useState("move");

  return (
    <Card>
      <div className="rounded-control border-border flex justify-between border p-1">
        {tools.map((t) => (
          <ToolButton
            active={tool === t.id}
            key={t.id}
            onSelect={setTool}
            tool={t}
          />
        ))}
      </div>

      <div className="flex justify-between">
        {alignments.map((a) => (
          <IconButton icon={a.icon} key={a.id} label={a.label} />
        ))}
      </div>

      <ul className="space-y-1">
        {layers.map((layer, i) => (
          <LayerRow
            icon={layer.icon}
            key={layer.id}
            selected={i === 1}
            width={layer.width}
          />
        ))}
      </ul>
    </Card>
  );
}
