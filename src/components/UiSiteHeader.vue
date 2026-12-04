<script setup lang="ts">
import { computed, ref, watchEffect, type ComponentPublicInstance, type PropType } from "vue"
import LinkOrButton from "./LinkOrButton.vue"
import type { NavLink } from "./navigation"
import { useScrollPast } from "./scroll"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/site-header.css"

/*
 * A marketing site header: brand, a centred row of links and actions, in
 * a bar that sticks to the top of its scroller. It's clear over the page
 * at the top and turns into a translucent bar with a hairline once the
 * page scrolls ([data-scrolled]).
 * - #brand: the logo; #actions: always shown (e.g. Log in, a menu button);
 *   #cta: the call to action at the end.
 * - `absorb`: the hero's CTA element. The header's #cta then stays hidden
 *   until that element scrolls up under the header, and slides in as it
 *   goes, so the CTA looks taken up into the bar ([data-absorbed]). It
 *   takes an element or a component ref (its root element is used); null
 *   (a ref before mount) already counts as absorbing. `v-model:absorbed`
 *   reports the takeover.
 * Emits `select` with a link's value (links with href also navigate).
 */
const props = defineProps({
  ...themeProps,
  items: { type: Array as PropType<NavLink[]>, default: () => [] },
  current: { type: String, default: undefined },
  /** The hero CTA the header takes over once it scrolls under the bar. */
  absorb: { type: Object as PropType<HTMLElement | ComponentPublicInstance | null>, default: undefined },
  /** Names the navigation landmark. */
  label: { type: String, default: "Main" },
})

const emit = defineEmits<{ select: [value: string] }>()
const absorbed = defineModel<boolean>("absorbed", { default: false })

const root = ref<HTMLElement | null>(null)
const target = () => {
  const absorb = props.absorb
  return absorb && "$el" in absorb ? (absorb.$el as HTMLElement) : absorb
}
const { scrolled, passed } = useScrollPast(root, target)

// Without a hero CTA to take over, the header's own CTA always shows.
const absorbs = computed(() => props.absorb !== undefined)
const showCta = computed(() => !absorbs.value || passed.value)
watchEffect(() => (absorbed.value = absorbs.value && passed.value))
</script>

<template>
  <header
    :data-theme="theme"
    ref="root"
    class="ui-site-header"
    :data-scrolled="scrolled || undefined"
    :data-absorb="absorbs || undefined"
    :data-absorbed="absorbed || undefined"
  >
    <div class="ui-site-header-inner">
      <div class="ui-site-header-brand">
        <slot name="brand" />
      </div>
      <nav v-if="items.length" class="ui-site-header-nav" :aria-label="label">
        <ul class="ui-site-header-links">
          <li v-for="item in items" :key="item.value">
            <LinkOrButton
              :href="item.href"
              class="ui-site-header-link"
              :current="item.value === current"
              @click="emit('select', item.value)"
            >
              {{ item.label }}
            </LinkOrButton>
          </li>
        </ul>
      </nav>
      <div class="ui-site-header-end">
        <slot name="actions" />
        <div v-if="$slots.cta" class="ui-site-header-cta" :inert="!showCta || undefined">
          <div class="ui-site-header-cta-inner">
            <slot name="cta" />
          </div>
        </div>
      </div>
    </div>
  </header>
</template>
