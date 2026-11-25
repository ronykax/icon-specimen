import { Star, ThumbsDown, ThumbsUp } from "lucide-react";
import { useCallback, useState } from "react";
import { IconButton } from "./button";
import { Card } from "./card";
import { SkeletonText } from "./skeleton";

const stars = [1, 2, 3, 4, 5];

function StarButton({
  value,
  filled,
  onSelect,
}: {
  filled: boolean;
  onSelect: (value: number) => void;
  value: number;
}) {
  const handleClick = useCallback(() => onSelect(value), [onSelect, value]);
  return (
    <button
      aria-label={`${value} star${value === 1 ? "" : "s"}`}
      aria-pressed={filled}
      className={`transition-colors ${filled ? "text-warning" : "text-fill-strong hover:text-fg-muted"}`}
      onClick={handleClick}
      type="button"
    >
      <Star className="size-7 fill-current" />
    </button>
  );
}

type Vote = "up" | "down" | null;

export function RatingBlock() {
  const [rating, setRating] = useState(4);
  const [vote, setVote] = useState<Vote>(null);

  const voteUp = useCallback(
    () => setVote((v) => (v === "up" ? null : "up")),
    []
  );
  const voteDown = useCallback(
    () => setVote((v) => (v === "down" ? null : "down")),
    []
  );

  return (
    <Card>
      <div className="flex gap-1.5">
        {stars.map((value) => (
          <StarButton
            filled={value <= rating}
            key={value}
            onSelect={setRating}
            value={value}
          />
        ))}
      </div>
      <SkeletonText lines={3} />
      <div className="flex gap-2">
        <IconButton
          icon={ThumbsUp}
          label="Helpful"
          onClick={voteUp}
          pressed={vote === "up"}
          variant="secondary"
        />
        <IconButton
          icon={ThumbsDown}
          label="Not helpful"
          onClick={voteDown}
          pressed={vote === "down"}
          variant="secondary"
        />
      </div>
    </Card>
  );
}
