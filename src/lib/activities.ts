import { parse } from "yaml";
import raw from "../data/activities.yml?raw";

export type ActivityType = "education" | "workshop" | "meeting" | "admin";
export type ActivityFormat = "online" | "in-person" | "hybrid" | "unknown";

export interface Activity {
  id: string;
  title: string;
  type: ActivityType;
  format: ActivityFormat;
  sessions: string[];
  time?: string;
  venue?: string;
  partner?: string;
  fee?: string;
  post?: string;
  confirmed: boolean;
}

const TZ = "America/Vancouver";

// YAML 의 날짜는 Date 로 읽힐 수 있으니 항상 "YYYY-MM-DD" 문자열로 맞춘다.
function toDay(v: unknown): string {
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return String(v).slice(0, 10);
}

export const activities: Activity[] = (parse(raw) as Record<string, unknown>[]).map((a) => ({
  ...(a as unknown as Activity),
  sessions: ((a.sessions as unknown[]) ?? []).map(toDay).sort(),
  confirmed: a.confirmed !== false,
}));

/** 밴쿠버 기준 오늘 날짜 (YYYY-MM-DD). 빌드할 때 한 번 정해진다. */
export function today(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(now);
}

export const lastDay = (a: Activity) => a.sessions[a.sessions.length - 1] ?? "";
export const firstDay = (a: Activity) => a.sessions[0] ?? "";

const isEvent = (a: Activity) => a.type !== "admin";

/** 마지막 회차가 오늘 이후인 행사. 가까운 순. */
export function upcoming(day = today()): Activity[] {
  return activities
    .filter((a) => isEvent(a) && lastDay(a) >= day)
    .sort((a, b) => firstDay(a).localeCompare(firstDay(b)));
}

/** 이미 끝난 행사. 최근 순. */
export function past(day = today()): Activity[] {
  return activities.filter((a) => isEvent(a) && lastDay(a) < day).sort((a, b) => lastDay(b).localeCompare(lastDay(a)));
}

export function stats(year: number) {
  const inYear = activities.filter((a) => isEvent(a) && a.sessions.some((s) => s.startsWith(String(year))));
  const sessions = inYear.flatMap((a) => a.sessions.filter((s) => s.startsWith(String(year))).map((s) => ({ a, s })));
  const byMonth = Array.from({ length: 12 }, (_, i) => {
    const mm = String(i + 1).padStart(2, "0");
    return sessions.filter(({ s }) => s.slice(5, 7) === mm).length;
  });
  const count = (f: ActivityFormat) => sessions.filter(({ a }) => a.format === f).length;
  return {
    programs: inYear.filter((a) => a.type === "education" || a.type === "workshop").length,
    sessions: sessions.length,
    partnered: inYear.filter((a) => a.partner).length,
    online: count("online"),
    inPerson: count("in-person"),
    unknown: count("unknown") + count("hybrid"),
    byMonth,
  };
}

export const FORMAT_LABEL: Record<ActivityFormat, string> = {
  online: "온라인",
  "in-person": "대면",
  hybrid: "온·오프라인",
  unknown: "방식 미정",
};

export const TYPE_LABEL: Record<ActivityType, string> = {
  education: "교육",
  workshop: "워크숍",
  meeting: "총회·모임",
  admin: "운영",
};

const WEEKDAY = ["일", "월", "화", "수", "목", "금", "토"];

/** "5월 23일 (토)" 모양. 날짜만 다루므로 시간대 영향 없음. */
export function formatDay(day: string): string {
  const [y, m, d] = day.split("-").map(Number);
  const wd = WEEKDAY[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  return `${m}월 ${d}일 (${wd})`;
}

export function formatSessions(a: Activity): string {
  return a.sessions.map(formatDay).join(" · ");
}
