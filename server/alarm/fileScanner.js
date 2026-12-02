const fs = require("fs");
const path = require("path");

const IST_TIME_ZONE = "Asia/Kolkata";
const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const HOUR_MS = 60 * 60 * 1000;

/**
 * Returns all alarm files between the given date range.
 *
 * Dates are treated as absolute timestamps.
 * Filename day, month and hour are always calculated in IST,
 * regardless of the Docker container's timezone.
 *
 * @param {string} baseDir
 * @param {Date} fromDate
 * @param {Date} toDate
 * @returns {string[]}
 */
function getAlarmFiles(baseDir, fromDate, toDate) {
  const filesToScan = [];

  if (
    !(fromDate instanceof Date) ||
    !(toDate instanceof Date) ||
    Number.isNaN(fromDate.getTime()) ||
    Number.isNaN(toDate.getTime()) ||
    fromDate > toDate
  ) {
    return filesToScan;
  }

  // Align iteration with IST hour boundaries, which fall on UTC half-hours.
  const startHour =
    Math.floor((fromDate.getTime() + IST_OFFSET_MS) / HOUR_MS) * HOUR_MS -
    IST_OFFSET_MS;
  const endHour =
    Math.floor((toDate.getTime() + IST_OFFSET_MS) / HOUR_MS) * HOUR_MS -
    IST_OFFSET_MS;

  console.log("========== FILE SCANNER DEBUG ==========");
  console.log("Base directory:", baseDir);
  console.log("From date:", fromDate.toISOString());
  console.log("To date:", toDate.toISOString());
  console.log("Directory exists:", fs.existsSync(baseDir));

  if (fs.existsSync(baseDir)) {
    console.log("Available files:", fs.readdirSync(baseDir));
  }
  console.log("========================================");

  for (let timestamp = startHour; timestamp <= endHour; timestamp += HOUR_MS) {
    const parts = new Intl.DateTimeFormat("en-IN", {
      timeZone: IST_TIME_ZONE,
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      hourCycle: "h23",
    }).formatToParts(new Date(timestamp));

    const values = {};

    for (const part of parts) {
      if (part.type !== "literal") {
        values[part.type] = part.value;
      }
    }

    const day = Number(values.day);
    const month = Number(values.month);
    const hour24 = Number(values.hour);
    const hour = hour24 % 12 || 12;

    const fileName = `${day}_${month}_${hour}_Alarm.inc`;

    const filePath = path.join(baseDir, fileName);

    console.log("Checking file:", fileName);
    console.log("File exists:", fs.existsSync(filePath));

    if (fs.existsSync(filePath)) {
      filesToScan.push(filePath);
    }
  }

  return filesToScan;
}

module.exports = getAlarmFiles;
