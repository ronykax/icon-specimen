import type { LucideIcon } from "lucide-react";
import { Bookmark, Heart, MessageCircle, Repeat2 } from "lucide-react";
import { useCallback, useState } from "react";
import { Card } from "./card";
import { SkeletonText } from "./skeleton";

interface ReactionProps {
  active?: boolean;
  activeClass?: string;
  count?: number;
  fill?: boolean;
  icon: LucideIcon;
  label: string;
  onClick?: () => void;
}

function Reaction({
  active = false,
  activeClass = "",
  count,
  fill = false,
  icon: Icon,
  label,
  onClick,
}: ReactionProps) {
  return (
    <button
      aria-label={label}
      aria-pressed={onClick ? active : undefined}
      className={`flex items-center gap-2 text-sm tabular-nums transition-colors ${
        active ? activeClass : "text-fg-muted hover:text-fg"
      }`}
      onClick={onClick}
      type="button"
    >
      <Icon className={`size-5 ${active && fill ? "fill-current" : ""}`} />
      {count === undefined ? null : <span>{count}</span>}
    </button>
  );
}

export function ReactionsBlock() {
  const [liked, setLiked] = useState(false);
  const [reposted, setReposted] = useState(false);
  const [saved, setSaved] = useState(false);

  const toggleLike = useCallback(() => setLiked((v) => !v), []);
  const toggleRepost = useCallback(() => setReposted((v) => !v), []);
  const toggleSave = useCallback(() => setSaved((v) => !v), []);

  return (
    <Card>
      <SkeletonText lines={4} />
      <div className="flex items-center gap-6">
        <Reaction
          active={liked}
          activeClass="text-danger"
          count={112 + (liked ? 1 : 0)}
          fill
          icon={Heart}
          label="Like"
          onClick={toggleLike}
        />
        <Reaction count={8} icon={MessageCircle} label="Comments" />
        <Reaction
          active={reposted}
          activeClass="text-success"
          count={11 + (reposted ? 1 : 0)}
          icon={Repeat2}
          label="Repost"
          onClick={toggleRepost}
        />
        <span className="ml-auto">
          <Reaction
            active={saved}
            activeClass="text-fg"
            fill
            icon={Bookmark}
            label="Save"
            onClick={toggleSave}
          />
        </span>
      </div>
    </Card>
  );
}
