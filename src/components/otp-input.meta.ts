import { defineMeta } from "./meta"

export const otpInputMeta = defineMeta({
  name: "otp-input",
  label: "Verification Code",
  variants: ["outline", "filled"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "outline", size: "md" },
  states: {
    empty: {},
    partial: { props: { defaultValue: "12" } },
    complete: { props: { defaultValue: "123456" } },
    "four digits": { props: { length: 4, groupSize: 0, defaultValue: "42" } },
    disabled: { props: { defaultValue: "123456", disabled: true } },
    invalid: { props: { defaultValue: "123456", invalid: true, error: "That code didn't work." } },
  },
})

export type OtpInputVariant = (typeof otpInputMeta.variants)[number]
export type OtpInputSize = (typeof otpInputMeta.sizes)[number]
