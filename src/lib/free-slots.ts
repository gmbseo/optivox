import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

function loadGoogleEnv() {
  const path = join(process.cwd(), ".env");
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, "utf8").split(/\r?\n/)) {
    const match = /^(GOOGLE_[A-Z0-9_]+)=(.*)$/.exec(line);
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2];
  }
}

loadGoogleEnv();

const TIME_ZONE = "Asia/Jerusalem";
const FREE_TITLE = /\bfree\b/i;

export type FreeSlot = {
  id: string;
  start: Date;
  label: string;
  title: string;
};

export type DaySlots = {
  label: string;
  slots: FreeSlot[];
};

type GoogleEvent = {
  id?: string;
  status?: string;
  summary?: string;
  start?: { dateTime?: string; date?: string };
  end?: { dateTime?: string; date?: string };
};

function requiredEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name}`);
  return value;
}

function localCredentials() {
  const folder = process.env.GOOGLE_LOCAL_ASSETS;
  if (!folder) return null;
  const secretName = readdirSync(folder).find((name) => name.startsWith("client_secret_") && name.endsWith(".json"));
  if (!secretName) throw new Error("Missing Google client file");
  const creds = JSON.parse(readFileSync(join(folder, secretName), "utf8")).installed as {
    client_id: string;
    client_secret: string;
  };
  const token = JSON.parse(readFileSync(join(folder, "google-token.json"), "utf8")) as {
    refresh_token: string;
  };
  return creds.client_id && creds.client_secret && token.refresh_token
    ? { clientId: creds.client_id, clientSecret: creds.client_secret, refreshToken: token.refresh_token }
    : null;
}

function googleCredentials() {
  const local = localCredentials();
  if (local) return local;
  return {
    clientId: requiredEnv("GOOGLE_CLIENT_ID"),
    clientSecret: requiredEnv("GOOGLE_CLIENT_SECRET"),
    refreshToken: requiredEnv("GOOGLE_REFRESH_TOKEN"),
  };
}

function parts(date: Date) {
  const formatted = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    weekday: "short",
    hourCycle: "h23",
  }).formatToParts(date);
  const value = (type: string) => formatted.find((part) => part.type === type)?.value ?? "";
  const weekday = value("weekday");
  const weekdayIndex = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(weekday);
  return {
    year: Number(value("year")),
    month: Number(value("month")),
    day: Number(value("day")),
    hour: Number(value("hour")),
    minute: Number(value("minute")),
    weekdayIndex,
  };
}

function zoneOffsetMs(date: Date) {
  const part = parts(date);
  const asUtc = Date.UTC(part.year, part.month - 1, part.day, part.hour, part.minute);
  return asUtc - Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), date.getUTCHours(), date.getUTCMinutes());
}

function zonedTime(year: number, month: number, day: number, minutes: number) {
  const hour = Math.floor(minutes / 60);
  const minute = minutes % 60;
  const guess = new Date(Date.UTC(year, month - 1, day, hour, minute));
  return new Date(guess.getTime() - zoneOffsetMs(guess));
}

async function accessToken() {
  const credentials = googleCredentials();
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: credentials.clientId,
      client_secret: credentials.clientSecret,
      refresh_token: credentials.refreshToken,
      grant_type: "refresh_token",
    }),
  });
  const body = (await response.json()) as { access_token?: string; error?: string };
  if (!body.access_token) throw new Error(body.error ?? "Google token refresh failed");
  return body.access_token;
}

async function eventsBetween(start: Date, end: Date) {
  const calendarId = requiredEnv("GOOGLE_CALENDAR_ID");
  const url = new URL(
    `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId)}/events`,
  );
  url.searchParams.set("timeMin", start.toISOString());
  url.searchParams.set("timeMax", end.toISOString());
  url.searchParams.set("singleEvents", "true");
  url.searchParams.set("orderBy", "startTime");
  const response = await fetch(url, {
    headers: { authorization: `Bearer ${await accessToken()}` },
  });
  const body = (await response.json()) as { items?: GoogleEvent[]; error?: { message?: string } };
  if (!response.ok) throw new Error(body.error?.message ?? "Could not read the calendar");
  return body.items ?? [];
}

function eventRange(event: GoogleEvent) {
  if (event.start?.dateTime && event.end?.dateTime) {
    return [new Date(event.start.dateTime), new Date(event.end.dateTime)] as const;
  }
  if (event.start?.date && event.end?.date) {
    const [year, month, day] = event.start.date.split("-").map(Number);
    const [endYear, endMonth, endDay] = event.end.date.split("-").map(Number);
    return [zonedTime(year, month, day, 0), zonedTime(endYear, endMonth, endDay, 0)] as const;
  }
  return null;
}

function isFreeMeeting(event: GoogleEvent) {
  return event.status !== "cancelled" && FREE_TITLE.test(event.summary ?? "");
}

export async function freeSlots(dayCount = 14): Promise<DaySlots[]> {
  const now = new Date();
  const today = parts(now);
  const rangeStart = zonedTime(today.year, today.month, today.day, 0);
  const last = new Date(rangeStart.getTime() + dayCount * 24 * 60 * 60 * 1000);
  const meetings = await eventsBetween(rangeStart, last);
  const dayLabel = new Intl.DateTimeFormat("he-IL", {
    timeZone: TIME_ZONE,
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const timeLabel = new Intl.DateTimeFormat("he-IL", {
    timeZone: TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  const byDay = new Map<string, DaySlots>();

  for (const event of meetings) {
    if (!isFreeMeeting(event)) continue;
    const range = eventRange(event);
    if (!range) continue;
    const [start, end] = range;
    if (end <= now || !event.id) continue;
    const key = dayLabel.format(start);
    const day = byDay.get(key) ?? { label: key, slots: [] };
    day.slots.push({
      id: event.id,
      start,
      title: event.summary ?? "free",
      label: `${timeLabel.format(start)}–${timeLabel.format(end)}`,
    });
    byDay.set(key, day);
  }

  return [...byDay.values()];
}

export async function reserveSlot(input: { eventId: string; name: string; phone: string }) {
  const name = input.name.trim();
  const phone = input.phone.trim();
  if (name.length < 2) throw new Error("חסר שם");
  if (phone.length < 9) throw new Error("חסר טלפון");
  if (FREE_TITLE.test(name)) throw new Error("השם לא יכול לכלול free");

  const calendarId = requiredEnv("GOOGLE_CALENDAR_ID");
  const token = await accessToken();
  const eventUrl = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId)}/events/${encodeURIComponent(input.eventId)}`;
  const current = await fetch(eventUrl, { headers: { authorization: `Bearer ${token}` } });
  const event = (await current.json()) as GoogleEvent & { error?: { message?: string } };
  if (!current.ok) throw new Error(event.error?.message ?? "התור לא נמצא");
  if (!isFreeMeeting(event)) throw new Error("השעה כבר נתפסה");

  const updated = await fetch(eventUrl, {
    method: "PATCH",
    headers: {
      authorization: `Bearer ${token}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      summary: name,
      description: `טלפון: ${phone}`,
    }),
  });
  if (!updated.ok) {
    const body = (await updated.json()) as { error?: { message?: string } };
    throw new Error(body.error?.message ?? "לא ניתן לשמור את התור");
  }
}
