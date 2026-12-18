import { parse } from "yaml";
import raw from "../data/activities.yml?raw";

export type ActivityType = "education" | "workshop" | "meeting" | "admin";
export type ActivityFormat = "online" | "in-person" | "hybrid" | "unknown";
/** joint: KOMAA·파트너 공동 개최, partner: 파트너 주관 연계 활동. 없으면 KOMAA 주관. */
export type ActivityRelation = "joint" | "partner";

export interface Activity {
  id: string;
  title: string;
  type: ActivityType;
  format: ActivityFormat;
  sessions: string[];
  time?: string;
  venue?: string;
  partner?: string;
  relation?: ActivityRelation;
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

/** 협회 자체 활동 (KOMAA 주관 + 공동 개최). 파트너 주관 연계 활동은 따로 센다. */
export const isOwn = (a: Activity) => a.relation !== "partner";

/** "AAAMA 공동", "NAANA 주관 · 연계" 처럼 목록에 붙는 짧은 설명. */
export function relationLabel(a: Activity): string | null {
  if (!a.partner) return null;
  return a.relation === "partner" ? `${a.partner} 주관 · 연계` : `${a.partner} 공동`;
}

export function stats(year: number) {
  const y = String(year);
  const inYear = activities.filter((a) => isEvent(a) && a.sessions.some((s) => s.startsWith(y)));
  const sessionsOf = (list: Activity[]) =>
    list.flatMap((a) => a.sessions.filter((s) => s.startsWith(y)).map((s) => ({ a, s })));
  const own = inYear.filter(isOwn);
  const sessions = sessionsOf(own);
  const partnerSessions = sessionsOf(inYear.filter((a) => !isOwn(a)));
  const perMonth = (list: { s: string }[]) =>
    Array.from({ length: 12 }, (_, i) => {
      const mm = String(i + 1).padStart(2, "0");
      return list.filter(({ s }) => s.slice(5, 7) === mm).length;
    });
  const count = (f: ActivityFormat) => sessions.filter(({ a }) => a.format === f).length;
  const linked = inYear.filter((a) => a.partner);
  const byPartner = [...new Set(linked.map((a) => a.partner as string))].map((name) => ({
    name,
    count: linked.filter((a) => a.partner === name).length,
  }));
  return {
    programs: own.filter((a) => a.type === "education" || a.type === "workshop").length,
    sessions: sessions.length,
    /** 파트너와 함께한 프로그램 (공동 개최 + 연계) */
    partnered: linked.length,
    byPartner,
    online: count("online"),
    inPerson: count("in-person"),
    hybrid: count("hybrid"),
    unknown: count("unknown"),
    /** 주제·방식 같은 세부 내용을 아직 확인하지 못한 협회 활동 수 */
    unconfirmed: own.filter((a) => !a.confirmed).length,
    byMonth: perMonth(sessions),
    byMonthPartner: perMonth(partnerSessions),
  };
}

/** 협회 활동(KOMAA 주관·공동 개최) 기록이 있는 해. 최근 해가 먼저. 올해 이후는 뺀다. */
export function activityYears(day = today()): number[] {
  const current = Number(day.slice(0, 4));
  const ys = activities
    .filter((a) => isEvent(a) && isOwn(a))
    .flatMap((a) => a.sessions.map((s) => Number(s.slice(0, 4))));
  return [...new Set(ys)].filter((y) => y <= current).sort((a, b) => b - a);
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
