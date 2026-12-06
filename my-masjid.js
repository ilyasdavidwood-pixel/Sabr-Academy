"use strict";

const londonDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit"
});
const londonOffset = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/London", timeZoneName: "shortOffset"
});
const timeLabel = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/London", hour: "2-digit", minute: "2-digit"
});
const prayerNames = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
const controls = document.querySelector(".day-controls");
const buttons = [...controls.querySelectorAll("button")];
const table = document.querySelector("#jamaat-table");
const statusMessage = document.querySelector("#schedule-status");
const nextPrayer = document.querySelector("#next-prayer");
const countdown = document.querySelector("#next-countdown");
const fridayList = document.querySelector("#jumuah-times");
const fridayStatus = document.querySelector("#jumuah-status");
let records = {};
let selectedDay = 0;
let lastRender = "";

function dateKey(now, daysAhead = 0) {
  const parts = Object.fromEntries(londonDate.formatToParts(now).map(({ type, value }) => [type, value]));
  return new Date(Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day) + daysAhead))
    .toISOString().slice(0, 10);
}

function londonInstant(date, time) {
  const localAsUtc = Date.parse(date + "T" + time + ":00Z");
  const zone = londonOffset.formatToParts(localAsUtc).find(part => part.type === "timeZoneName").value;
  return localAsUtc - Number(zone.replace("GMT", "")) * 3_600_000;
}

function validTime(time) {
  return typeof time === "string" && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time);
}

function sessions(date) {
  const record = records[date];
  if (!record || !prayerNames.every(name => validTime(record.prayers?.[name]))) return [];
  const isFriday = new Date(date + "T12:00:00Z").getUTCDay() === 5;
  const friday = Array.isArray(record.friday) ? record.friday.filter(item => validTime(item?.time)) : [];
  if (isFriday && friday.length === 0) return [];
  return prayerNames.flatMap(name => {
    // Keep Friday's Dhuhr slot separate from the published Jumu'ah sessions.
    if (name === "Dhuhr" && isFriday) {
      return friday.map((item, index) => ({
        name: "Jumu’ah " + (index + 1), timestamp: londonInstant(date, item.time)
      }));
    }
    return [{ name, timestamp: londonInstant(date, record.prayers[name]) }];
  }).sort((first, second) => first.timestamp - second.timestamp);
}

function render() {
  const now = new Date();
  const today = dateKey(now);
  const tomorrow = dateKey(now, 1);
  const viewedDate = selectedDay === 0 ? today : tomorrow;
  const todayTimes = sessions(today);
  const upcoming = todayTimes.find(item => item.timestamp > now) ??
    (todayTimes.length ? sessions(tomorrow).find(item => item.timestamp > now) : undefined);
  nextPrayer.textContent = upcoming
    ? upcoming.name + " · " + timeLabel.format(upcoming.timestamp) +
      (dateKey(upcoming.timestamp) === tomorrow ? " tomorrow" : "")
    : "Check official timetable";
  countdown.hidden = !upcoming;
  if (upcoming) {
    const seconds = Math.ceil((upcoming.timestamp - now) / 1000);
    const units = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60];
    countdown.textContent = "In " + units.map(unit => String(unit).padStart(2, "0")).join(":");
  }

  const renderKey = viewedDate + "|" + today + "|" + upcoming?.timestamp;
  if (lastRender === renderKey) return;
  lastRender = renderKey;
  const times = sessions(viewedDate);
  table.hidden = times.length === 0;
  statusMessage.textContent = times.length
    ? ""
    : (selectedDay ? "Tomorrow’s Jamaat times are unavailable." : "Today’s Jamaat times are unavailable.");
  statusMessage.hidden = times.length > 0;
  const rows = times.map(({ name, timestamp }) => {
    const row = document.createElement("tr");
    const heading = document.createElement("th");
    heading.scope = "row";
    heading.textContent = name;
    if (timestamp === upcoming?.timestamp) {
      heading.textContent += " (next)";
      row.classList.add("is-next");
    }
    const cell = document.createElement("td");
    cell.textContent = timeLabel.format(timestamp);
    row.append(heading, cell);
    return row;
  });
  table.tBodies[0].replaceChildren(...rows);

  const friday = records[today]?.friday;
  const fridayItems = Array.isArray(friday) ? friday.filter(item => validTime(item?.time)) : [];
  fridayList.replaceChildren(...fridayItems.map(({ time, note }, index) => {
    const item = document.createElement("li");
    item.textContent = "Jamaat " + (index + 1) + " · " + time + (note ? " · " + note : "");
    return item;
  }));
  fridayList.hidden = fridayItems.length === 0;
  fridayStatus.hidden = fridayItems.length > 0;
}

async function loadTimes() {
  const urls = [new URL("../data/kma-times.json", location.href)];
  // Branch-based GitHub Pages may skip redeploys after automated commits.
  // Read the branch's public data file directly when hosted on a project site.
  const owner = location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i)?.[1];
  const repo = location.pathname.split("/")[1];
  if (owner && /^[a-z0-9_.-]+$/i.test(repo)) {
    urls.push("https://raw.githubusercontent.com/" + owner + "/" + repo + "/main/data/kma-times.json");
  }
  const results = await Promise.allSettled(urls.map(async url => {
    const response = await fetch(url, { cache: "no-cache", signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error("Timetable unavailable");
    const data = await response.json();
    return data.days ?? {};
  }));
  for (const result of results) {
    if (result.status === "fulfilled") Object.assign(records, result.value);
  }
  lastRender = "";
  render();
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    selectedDay = Number(button.dataset.day);
    for (const option of buttons) option.setAttribute("aria-pressed", String(option === button));
    render();
  });
}
controls.hidden = false;
render();
loadTimes();
setInterval(render, 1000);
setInterval(loadTimes, 15 * 60 * 1000);
