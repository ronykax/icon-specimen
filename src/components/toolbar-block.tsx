import { Bell, ClipboardPaste, Copy, Scissors } from "lucide-react";
import { CountBadge } from "./badge";
import { IconButton } from "./button";
import { Card } from "./card";
import { SkeletonText } from "./skeleton";

export function ToolbarBlock() {
  return (
    <Card>
      <div className="flex justify-center gap-3">
        <IconButton
          icon={Copy}
          label="Copy"
          round
          size="lg"
          variant="secondary"
        />
        <IconButton
          icon={Scissors}
          label="Cut"
          round
          size="lg"
          variant="secondary"
        />
        <IconButton
          icon={ClipboardPaste}
          label="Paste"
          round
          size="lg"
          variant="secondary"
        />
        <IconButton
          icon={Bell}
          label="Notifications"
          round
          size="lg"
          variant="secondary"
        >
          <CountBadge className="absolute -top-1 -right-1">2</CountBadge>
        </IconButton>
      </div>
      <SkeletonText lines={3} />
    </Card>
  );
}
