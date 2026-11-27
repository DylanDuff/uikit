import type { IconName } from "./icons"

interface ButtonHookProps {
  variant: string
  size: string
  icon?: IconName
  iconStart?: IconName
  iconEnd?: IconName
}

/**
 * The styling hooks on a `.ui-button` (button.css): variant, size and which
 * icons it shows. Shared by UiButton and parts styled as buttons
 * (UiDialogClose), so they all read the same attributes.
 */
export const buttonHooks = ({ variant, size, icon, iconStart, iconEnd }: ButtonHookProps) => ({
  "data-variant": variant,
  "data-size": size,
  "data-icon-only": icon ? "" : undefined,
  "data-icon-start": iconStart && !icon ? "" : undefined,
  "data-icon-end": iconEnd && !icon ? "" : undefined,
})
