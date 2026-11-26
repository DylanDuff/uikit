/*
 * Prints a CSS linear() easing that traces a damped spring, for motion
 * tokens like --ui-ease-spring (src/css/tokens/primitives.css).
 *
 *   node scripts/spring.mjs [bounce] [points]
 *
 * `bounce` (0 to <1, default 0.14) is how far it overshoots: the damping
 * ratio is 1 − bounce, as in Motion's duration/bounce springs. The curve
 * is normalised so the spring has settled (within 0.1%) at 100%, so the
 * transition's duration is the time it takes to come to rest.
 */
const bounce = Number(process.argv[2] ?? 0.14)
const points = Number(process.argv[3] ?? 40)

const damping = 1 - bounce
const settle = 0.001
// Choose the natural frequency so the envelope falls to `settle` at t = 1.
const decay = Math.log(1 / (settle * Math.sqrt(1 - damping ** 2)))
const frequency = decay / damping
const damped = frequency * Math.sqrt(1 - damping ** 2)

function position(time) {
  const envelope = Math.exp(-damping * frequency * time)
  return 1 - envelope * (Math.cos(damped * time) + ((damping * frequency) / damped) * Math.sin(damped * time))
}

const stops = Array.from({ length: points + 1 }, (_, index) => {
  const value = index === points ? 1 : position(index / points)
  return Number(value.toFixed(4))
})
console.log(`linear(${stops.join(", ")})`)
