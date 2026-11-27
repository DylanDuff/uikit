/*
 * Sample data for the Charts page: deterministic (no randomness, so
 * screenshots and reloads match), shaped like real product metrics.
 */
const months = Array.from({ length: 12 }, (_, month) => new Date(2026, month, 1))

/** A smooth seasonal curve: base + trend per month + a yearly wave. */
const seasonal = (base: number, trend: number, swing: number, phase: number) => (month: number) =>
  Math.round(base + trend * month + swing * Math.sin((month + phase) / 1.9))

const organic = seasonal(4200, 260, 600, 0)
const paid = seasonal(2600, 120, 900, 2)
const referral = seasonal(1200, 90, 300, 4)

/** Monthly visitors by channel (dates on x). */
export const visitors = months.map((month, index) => ({
  month,
  organic: organic(index),
  paid: paid(index),
  referral: referral(index),
}))

export const visitorSeries = [
  { key: "organic", label: "Organic" },
  { key: "paid", label: "Paid" },
  { key: "referral", label: "Referral" },
]

/** Revenue by region, this year against last (categories on x). */
export const revenue = [
  { region: "North America", lastYear: 182, thisYear: 214 },
  { region: "Europe", lastYear: 146, thisYear: 171 },
  { region: "Asia Pacific", lastYear: 98, thisYear: 133 },
  { region: "Latin America", lastYear: 41, thisYear: 52 },
  { region: "Middle East", lastYear: 27, thisYear: 38 },
]

export const revenueSeries = [
  { key: "lastYear", label: "2025" },
  { key: "thisYear", label: "2026" },
]

/** Sessions by device: parts of a whole. */
export const devices = [
  { device: "Desktop", sessions: 48210 },
  { device: "Mobile", sessions: 39640 },
  { device: "Tablet", sessions: 8120 },
  { device: "Other", sessions: 2030 },
]

/** Daily values for stat tiles: 30 days of a gently noisy trend. */
const days = Array.from({ length: 30 }, (_, day) => new Date(2026, 10, day + 1))
const daily = (base: number, trend: number, wobble: number) =>
  days.map((day, index) => ({
    day,
    value:
      Math.round((base + trend * index + wobble * Math.sin(index * 1.3) + wobble * 0.5 * Math.cos(index * 2.9)) * 100) /
      100,
  }))

export const stats = [
  { title: "Revenue", value: "$48.2k", delta: 12.4, data: daily(1300, 18, 90), format: "currency" },
  { title: "Active users", value: "3,912", delta: 5.1, data: daily(118, 0.9, 7), format: "number" },
  { title: "Churn", value: "2.3%", delta: -0.4, data: daily(2.8, -0.02, 0.15), format: "percent" },
] as const

export const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 })
export const monthName = new Intl.DateTimeFormat("en-US", { month: "short" })

/**
 * A year of daily contributions to 2026-11-27: busy weekdays, quiet
 * weekends, a few days off, bursts around releases and a December break.
 * A hashed sine stands in for noise, so it is the same on every load.
 */
const noise = (index: number) => {
  const value = Math.sin(index * 12.9898) * 43758.5453
  return value - Math.floor(value)
}
const lastDay = new Date(2026, 10, 27)
export const contributions = Array.from({ length: 365 }, (_, index) => {
  const date = new Date(lastDay.getFullYear(), lastDay.getMonth(), lastDay.getDate() - 364 + index)
  const weekend = date.getDay() === 0 || date.getDay() === 6
  const holiday = date.getMonth() === 11 && date.getDate() >= 22
  const release = Math.max(0, Math.sin(index / 9.5)) ** 6 * 14
  const roll = noise(index)
  const off = holiday || roll < (weekend ? 0.55 : 0.12)
  return { date, count: off ? 0 : Math.round((weekend ? 1 : 3) + roll * (weekend ? 3 : 7) + release) }
})

/** Names for the chart slots, in order (--ui-chart-1…6), for colour pickers. */
export const chartHues = ["accent", "rose", "cyan", "yellow", "purple", "lime"]
