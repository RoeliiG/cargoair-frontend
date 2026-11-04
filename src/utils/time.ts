// the backend works in UTC, the planners see Brussels local time
const timeZone = "Europe/Brussels"

const timeFormat = new Intl.DateTimeFormat("en-GB", {timeZone, hour: "2-digit", minute: "2-digit"})
const dayFormat = new Intl.DateTimeFormat("en-GB", {timeZone, weekday: "short", day: "numeric", month: "short"})
// en-CA writes dates as yyyy-mm-dd
const isoDateFormat = new Intl.DateTimeFormat("en-CA", {timeZone})

export const timeZoneLabel = "Brussels local time"

export function formatTime(instant: string) {
    return timeFormat.format(new Date(instant))
}

export function formatDay(instant: string) {
    return dayFormat.format(new Date(instant))
}

// a date from the URL or the backend (yyyy-mm-dd), not a moment in time
export function formatDate(date: string) {
    return new Intl.DateTimeFormat("en-GB", {timeZone: "UTC", weekday: "long", day: "numeric", month: "long"})
        .format(new Date(date))
}

export function todayInBrussels() {
    return isoDateFormat.format(new Date())
}

// how many local days later "to" is than "from", for the +1 after a time
export function daysBetween(from: string, to: string) {
    const fromDay = Date.parse(isoDateFormat.format(new Date(from)))
    const toDay = Date.parse(isoDateFormat.format(new Date(to)))
    return Math.round((toDay - fromDay) / (24 * 60 * 60 * 1000))
}

export function minutesBetween(from: string, to: string) {
    return Math.round((Date.parse(to) - Date.parse(from)) / (60 * 1000))
}
