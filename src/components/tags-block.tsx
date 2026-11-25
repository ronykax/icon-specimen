import { BookOpen, Bug, Rocket } from "lucide-react";
import { Tag } from "./badge";
import { Card } from "./card";
import { Skeleton } from "./skeleton";

export function TagsBlock() {
  return (
    <Card>
      <div className="flex items-center gap-6">
        <Skeleton className="flex-1" />
        <Tag icon={Bug} tone="danger">
          Bug
        </Tag>
      </div>
      <div className="flex items-center gap-6">
        <Skeleton className="flex-1" />
        <Tag icon={Rocket} tone="info">
          Feature
        </Tag>
      </div>
      <div className="flex items-center gap-6">
        <Skeleton className="flex-1" />
        <Tag icon={BookOpen} tone="success">
          Docs
        </Tag>
      </div>
    </Card>
  );
}
