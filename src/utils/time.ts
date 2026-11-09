// the backend works in UTC, the planners see Brussels local time
const timeZone = "Europe/Brussels"

const timeFormat = new Intl.DateTimeFormat("en-GB", {timeZone, hour: "2-digit", minute: "2-digit"})
const dayFormat = new Intl.DateTimeFormat("en-GB", {timeZone, weekday: "short", day: "numeric", month: "short"})
// en-CA writes dates as yyyy-mm-dd
const isoDateFormat = new Intl.DateTimeFormat("en-CA", {timeZone})

export const timeZoneLabel = "Brussels time"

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

// works in UTC, so the nights the clocks change are still one day
export function addDays(date: string, days: number) {
    const day = new Date(date)
    day.setUTCDate(day.getUTCDate() + days)
    return day.toISOString().slice(0, 10)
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

// sv-SE writes "yyyy-mm-dd hh:mm", almost the value a datetime-local input uses
const inputFormat = new Intl.DateTimeFormat("sv-SE", {
    timeZone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit",
})

// a moment as the value of a datetime-local input, in Brussels time
export function toInputValue(instant: Date) {
    return inputFormat.format(instant).replace(" ", "T")
}

// how far Brussels is ahead of UTC at that moment (1 or 2 hours)
function brusselsOffset(time: number) {
    return Date.parse(`${toInputValue(new Date(time))}Z`) - time
}

// the value of a datetime-local input (Brussels time) as an ISO string in UTC
export function fromInputValue(value: string) {
    const asUtc = Date.parse(`${value}Z`)
    // the offset is checked twice because it changes on the nights the clocks change
    return new Date(asUtc - brusselsOffset(asUtc - brusselsOffset(asUtc))).toISOString()
}
