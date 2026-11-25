import {
  Music,
  Pause,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
} from "lucide-react";
import { useCallback, useState } from "react";
import { IconButton } from "./button";
import { Card } from "./card";
import { Skeleton } from "./skeleton";

export function PlayerBlock() {
  const [playing, setPlaying] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);

  const togglePlay = useCallback(() => setPlaying((v) => !v), []);
  const toggleShuffle = useCallback(() => setShuffle((v) => !v), []);
  const toggleRepeat = useCallback(() => setRepeat((v) => !v), []);

  return (
    <Card>
      <div className="flex items-center gap-4">
        <div className="rounded-control bg-fill text-fg-muted flex size-14 shrink-0 items-center justify-center">
          <Music className="size-6" />
        </div>
        <div className="flex-1 space-y-3">
          <Skeleton className="w-1/2" />
          <Skeleton className="w-1/3" />
        </div>
      </div>

      <div>
        <div className="rounded-pill bg-fill h-1.5 overflow-hidden">
          <div className="rounded-pill bg-accent h-full w-2/5" />
        </div>
        <div className="text-fg-muted mt-2 flex justify-between text-xs tabular-nums">
          <span>1:24</span>
          <span>3:32</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <IconButton
          icon={Shuffle}
          label="Shuffle"
          onClick={toggleShuffle}
          pressed={shuffle}
        />
        <IconButton icon={SkipBack} label="Previous" />
        <IconButton
          icon={playing ? Pause : Play}
          label={playing ? "Pause" : "Play"}
          onClick={togglePlay}
          round
          size="lg"
          variant="primary"
        />
        <IconButton icon={SkipForward} label="Next" />
        <IconButton
          icon={Repeat}
          label="Repeat"
          onClick={toggleRepeat}
          pressed={repeat}
        />
      </div>
    </Card>
  );
}
