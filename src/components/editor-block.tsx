import type { LucideIcon } from "lucide-react";
import {
  Bold,
  Image as ImageIcon,
  Italic,
  Link,
  List,
  ListOrdered,
  Strikethrough,
  Underline,
} from "lucide-react";
import { useCallback, useState } from "react";
import { IconButton } from "./button";
import { Card } from "./card";
import { SkeletonText } from "./skeleton";

interface Format {
  icon: LucideIcon;
  id: string;
  label: string;
}

const groups: { id: string; formats: Format[] }[] = [
  {
    id: "marks",
    formats: [
      { id: "bold", label: "Bold", icon: Bold },
      { id: "italic", label: "Italic", icon: Italic },
      { id: "underline", label: "Underline", icon: Underline },
      { id: "strike", label: "Strikethrough", icon: Strikethrough },
    ],
  },
  {
    id: "lists",
    formats: [
      { id: "bullets", label: "Bulleted list", icon: List },
      { id: "numbers", label: "Numbered list", icon: ListOrdered },
    ],
  },
  {
    id: "insert",
    formats: [
      { id: "link", label: "Link", icon: Link },
      { id: "image", label: "Image", icon: ImageIcon },
    ],
  },
];

function FormatButton({
  format,
  active,
  onToggle,
}: {
  active: boolean;
  format: Format;
  onToggle: (id: string) => void;
}) {
  const handleClick = useCallback(
    () => onToggle(format.id),
    [onToggle, format.id]
  );
  return (
    <IconButton
      icon={format.icon}
      label={format.label}
      onClick={handleClick}
      pressed={active}
      size="sm"
    />
  );
}

export function EditorBlock() {
  const [active, setActive] = useState<Set<string>>(() => new Set(["bold"]));

  const toggle = useCallback((id: string) => {
    setActive((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  return (
    <Card>
      <div className="rounded-control border-border overflow-hidden border">
        <div className="border-border flex items-center gap-1 border-b p-1.5">
          {groups.map((group, groupIndex) => (
            <div className="flex items-center gap-1" key={group.id}>
              {groupIndex > 0 ? (
                <span className="bg-border mx-1 h-5 w-px" />
              ) : null}
              {group.formats.map((format) => (
                <FormatButton
                  active={active.has(format.id)}
                  format={format}
                  key={format.id}
                  onToggle={toggle}
                />
              ))}
            </div>
          ))}
        </div>
        <SkeletonText className="p-4" lines={4} />
      </div>
    </Card>
  );
}
