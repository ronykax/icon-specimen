import { Paperclip, SendHorizontal, Smile } from "lucide-react";
import { IconButton } from "./button";
import { Card } from "./card";
import { Skeleton } from "./skeleton";

export function ChatBlock() {
  return (
    <Card>
      <div className="space-y-3">
        <div className="rounded-control bg-fill w-3/4 space-y-2.5 p-3.5">
          <Skeleton variant="strong" />
          <Skeleton className="w-3/5" variant="strong" />
        </div>
        <div className="rounded-control bg-accent text-accent-fg ml-auto w-3/5 p-3.5">
          <Skeleton variant="tinted" />
        </div>
      </div>

      <div className="rounded-control border-border flex items-center gap-1 border p-1.5">
        <IconButton icon={Paperclip} label="Attach file" size="sm" />
        <input
          aria-label="Message"
          className="placeholder:text-fg-muted h-8 min-w-0 flex-1 bg-transparent px-1 text-sm outline-none"
          placeholder="Type a message…"
        />
        <IconButton icon={Smile} label="Emoji" size="sm" />
        <IconButton
          icon={SendHorizontal}
          label="Send"
          size="sm"
          variant="primary"
        />
      </div>
    </Card>
  );
}
