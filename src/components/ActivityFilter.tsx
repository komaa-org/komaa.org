import { useState } from "react";

// 교육·세미나 페이지의 "지난 교육" 필터. 페이지에서 상호작용이 필요한 유일한 부분이라
// React 아일랜드로 둔다 (client:visible). 버튼 모양은 shadcn/ui 의 Button·Toggle 규칙을 따른다.

export interface FilterItem {
  id: string;
  title: string;
  format: "online" | "in-person" | "hybrid" | "unknown";
  formatLabel: string;
  typeLabel: string;
  when: string;
  note: string;
  href?: string;
}

const FILTERS = [
  { id: "all", label: "전체" },
  { id: "online", label: "온라인" },
  { id: "in-person", label: "대면" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

const chip: Record<FilterItem["format"], string> = {
  online: "bg-jade-soft text-ink",
  "in-person": "bg-ochre-soft text-ochre-ink",
  hybrid: "bg-sand text-text-2",
  unknown: "bg-sand text-text-2",
};

export default function ActivityFilter({ items }: { items: FilterItem[] }) {
  const [filter, setFilter] = useState<FilterId>("all");
  const shown = items.filter((i) => filter === "all" || i.format === filter);

  return (
    <div>
      <div role="group" aria-label="진행 방식으로 거르기" className="flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const on = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(f.id)}
              className={
                "min-h-11 cursor-pointer rounded-full border px-5 text-[15px] transition-colors " +
                (on ? "border-ink bg-ink text-white" : "border-line-strong bg-surface text-text hover:bg-sand")
              }
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {shown.length}건
      </p>

      <ul className="mt-2 grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-4">
        {shown.map((i) => (
          <li key={i.id} className="flex flex-col gap-2.5 rounded-card border border-line bg-surface px-5 py-5">
            <div className="flex flex-wrap gap-1.5 text-[13px]">
              <span className={"rounded-full px-2.5 py-1 " + chip[i.format]}>{i.formatLabel}</span>
              <span className="rounded-full bg-sand px-2.5 py-1 text-text-2">{i.typeLabel}</span>
            </div>
            <h3 className="text-lg leading-snug font-bold">
              {i.href ? (
                <a href={i.href} className="text-text no-underline hover:text-ink hover:underline">
                  {i.title}
                </a>
              ) : (
                i.title
              )}
            </h3>
            <p className="text-sm text-text-2">{i.when}</p>
            {i.note && <p className="text-sm text-muted">{i.note}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
