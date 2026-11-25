import { ChevronLeft, ChevronRight, Ellipsis, House } from "lucide-react";
import { useCallback, useState } from "react";
import { IconButton } from "./button";
import { Card } from "./card";
import { SkeletonText } from "./skeleton";

const LAST_PAGE = 10;
const slots = [
  { id: "p1", page: 1 },
  { id: "p2", page: 2 },
  { id: "p3", page: 3 },
  { id: "gap", page: null },
  { id: "p10", page: LAST_PAGE },
];

function PageButton({
  page,
  active,
  onSelect,
}: {
  active: boolean;
  onSelect: (page: number) => void;
  page: number;
}) {
  const handleClick = useCallback(() => onSelect(page), [onSelect, page]);
  return (
    <button
      aria-current={active ? "page" : undefined}
      className={`rounded-control flex size-8 items-center justify-center text-sm font-medium tabular-nums transition-colors ${
        active
          ? "bg-accent text-accent-fg"
          : "text-fg-muted hover:bg-fill hover:text-fg"
      }`}
      onClick={handleClick}
      type="button"
    >
      {page}
    </button>
  );
}

export function PaginationBlock() {
  const [page, setPage] = useState(2);

  const previous = useCallback(() => setPage((p) => Math.max(1, p - 1)), []);
  const next = useCallback(
    () => setPage((p) => Math.min(LAST_PAGE, p + 1)),
    []
  );

  return (
    <Card>
      <nav aria-label="Breadcrumb">
        <ol className="text-fg-muted flex items-center gap-1.5 text-sm">
          <li>
            <IconButton icon={House} label="Home" size="sm" />
          </li>
          <li>
            <ChevronRight className="size-4" />
          </li>
          <li>Projects</li>
          <li>
            <ChevronRight className="size-4" />
          </li>
          <li className="text-fg font-medium">Readme</li>
        </ol>
      </nav>

      <SkeletonText lines={3} />

      <nav
        aria-label="Pagination"
        className="flex items-center justify-center gap-1"
      >
        <IconButton
          disabled={page === 1}
          icon={ChevronLeft}
          label="Previous page"
          onClick={previous}
          size="sm"
        />
        {slots.map((slot) =>
          slot.page === null ? (
            <span
              className="text-fg-muted flex size-8 items-center justify-center"
              key={slot.id}
            >
              <Ellipsis className="size-4" />
            </span>
          ) : (
            <PageButton
              active={page === slot.page}
              key={slot.id}
              onSelect={setPage}
              page={slot.page}
            />
          )
        )}
        <IconButton
          disabled={page === LAST_PAGE}
          icon={ChevronRight}
          label="Next page"
          onClick={next}
          size="sm"
        />
      </nav>
    </Card>
  );
}
