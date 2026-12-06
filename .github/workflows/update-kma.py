"""Refresh today's dated Jamaat record from KMA's public homepage."""

import datetime as dt
import json
import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.request import Request, urlopen
from zoneinfo import ZoneInfo

SOURCE = "https://ketteringmosque.co.uk/"
DATA = Path(__file__).resolve().parents[1] / "data" / "kma-times.json"
PRAYERS = {"fajr": "Fajr", "zuhr": "Dhuhr", "dhuhr": "Dhuhr", "asr": "Asr",
           "magrib": "Maghrib", "maghrib": "Maghrib", "isha": "Isha"}
TIME = r"(?:0?[1-9]|1[0-2]):[0-5][0-9]\s*[AP]M"


class TimetablePage(HTMLParser):
    def __init__(self):
        super().__init__()
        self.text = []
        self.rows = []
        self.row = None
        self.cell = None

    def handle_starttag(self, tag, attrs):
        if tag == "tr":
            self.row = []
        if tag in ("td", "th") and self.row is not None:
            self.cell = []

    def handle_data(self, data):
        self.text.append(data)
        if self.cell is not None:
            self.cell.append(data)

    def handle_endtag(self, tag):
        if tag in ("td", "th") and self.cell is not None:
            self.row.append(" ".join(" ".join(self.cell).split()))
            self.cell = None
        if tag == "tr" and self.row is not None:
            self.rows.append(self.row)
            self.row = None


def parse_page(html, today):
    page = TimetablePage()
    page.feed(html)
    text = " ".join(" ".join(page.text).split())
    date_label = re.escape(today.strftime("%A, %B ")) + "0?" + str(today.day)
    if not re.search(date_label + r"\s+Prayer Times\b", text, re.I):
        raise ValueError("The official page is missing today's date.")

    prayers = {}
    friday = {}
    columns = None
    for row in page.rows:
        labels = [cell.lower() for cell in row]
        if "prayer" in labels and "jamaat time" in labels:
            columns = (labels.index("prayer"), labels.index("jamaat time"))
            continue
        if columns and len(row) > max(columns):
            name = PRAYERS.get(labels[columns[0]])
            time = row[columns[1]]
            if name and re.fullmatch(TIME, time, re.I):
                prayers[name] = clock24(time)
        if len(row) == 2 and labels[0] in ("1st jamaat", "2nd jamaat"):
            match = re.fullmatch("(" + TIME + r")(?:\s*\(([^)]+)\))?", row[1], re.I)
            if match:
                friday[labels[0]] = {"time": clock24(match[1]), "note": (match[2] or "").capitalize()}
    if prayers.keys() != set(PRAYERS.values()):
        raise ValueError("KMA's Jamaat column did not contain all five prayers.")
    values = list(friday[key] for key in sorted(friday))
    if today.weekday() == 4 and not values:
        raise ValueError("Friday's Jumu'ah times could not be read.")
    return {"prayers": prayers, "friday": values}


def clock24(time):
    return dt.datetime.strptime(re.sub(r"\s+", "", time).upper(), "%I:%M%p").strftime("%H:%M")


def main():
    today = dt.datetime.now(ZoneInfo("Europe/London")).date()
    request = Request(SOURCE, headers={"User-Agent": "SabrAcademy/1.0", "Cache-Control": "no-cache"})
    with urlopen(request, timeout=20) as response:
        record = parse_page(response.read().decode("utf-8"), today)
    days = json.loads(DATA.read_text(encoding="utf-8"))["days"]
    days[today.isoformat()] = record
    cutoff = (today - dt.timedelta(days=2)).isoformat()
    current_days = {date: entry for date, entry in sorted(days.items()) if date >= cutoff}
    DATA.write_text(json.dumps({"days": current_days}, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
