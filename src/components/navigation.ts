/*
 * Navigation links shared by the site header and the off-canvas menu. A
 * link with `href` renders an <a>; without one, a button, and the
 * component emits `select` with its value either way.
 */
export interface NavLink {
  value: string
  label: string
  href?: string
  /** A line under the label, where the list has room (the off-canvas menu). */
  description?: string
}
