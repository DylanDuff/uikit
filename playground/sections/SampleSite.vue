<script setup lang="ts">
import { ref, type PropType } from "vue"
import UiBrowserFrame from "@uikit/components/UiBrowserFrame.vue"
import UiButton from "@uikit/components/UiButton.vue"
import UiChip from "@uikit/components/UiChip.vue"
import UiOffCanvas from "@uikit/components/UiOffCanvas.vue"
import UiSiteHeader from "@uikit/components/UiSiteHeader.vue"
import type { NavLink } from "@uikit/components/navigation"
import SampleDock, { type SampleDockOptions } from "./SampleDock.vue"

/*
 * A sample marketing page in a browser frame, shared by the Site header
 * and Off-canvas menu sections: a UiSiteHeader over a hero and feature
 * cards. The page scrolls inside the frame (.canvas-scroll lets the wheel
 * through). `cta`:
 * - absorb: the header takes over the hero's CTA once it scrolls under it;
 * - always: the header's CTA always shows;
 * - menu: the header's end holds a UiOffCanvas menu, kept in the frame
 *   (inline, teleported into the viewport around the scrolling page, since
 *   the sticky, blurred header would otherwise contain it).
 * `dock` replaces the header's links with a UiMorphMenu floating over
 * the page (SampleDock), sticky at its bottom or over the header's band.
 */
defineProps({
  cta: { type: String as PropType<"absorb" | "always" | "menu">, default: "absorb" },
  side: { type: String as PropType<"start" | "end">, default: "end" },
  variant: { type: String as PropType<"panel" | "floating">, default: "panel" },
  dock: { type: Object as PropType<SampleDockOptions>, default: undefined },
})

const links: NavLink[] = [
  { value: "product", label: "Product", description: "Everything your team needs to ship" },
  { value: "pricing", label: "Pricing", description: "Simple plans that grow with you" },
  { value: "customers", label: "Customers", description: "Stories from teams like yours" },
  { value: "docs", label: "Docs", description: "Guides, API reference and examples" },
  { value: "company", label: "Company", description: "About us, careers and press" },
]

const current = ref("product")
const heroCta = ref(null)
const viewport = ref<HTMLElement | null>(null)

const features = [
  { title: "Plan", text: "Roadmaps and cycles that keep everyone on the same page." },
  { title: "Build", text: "Issues, reviews and releases, linked end to end." },
  { title: "Measure", text: "Insights on throughput, without the spreadsheets." },
]
</script>

<template>
  <UiBrowserFrame url="https://acme.com" title="Acme marketing site" class="sample-site canvas-scroll">
    <!-- The viewport holds the off-canvas menu; the page scrolls inside it. -->
    <div ref="viewport" class="sample-site-viewport">
    <div class="sample-site-page">
      <SampleDock v-if="dock?.side === 'top'" :dock="dock" :links="links" v-model:current="current" />
      <UiSiteHeader
        :items="cta === 'menu' || dock ? [] : links.slice(0, 4)"
        :current="current"
        :absorb="cta === 'absorb' ? heroCta : undefined"
        @select="(value: string) => (current = value)"
      >
        <template #brand>
          <span class="sample-site-brand">
            <span class="sample-mark" aria-hidden="true">A</span>
            Acme
          </span>
        </template>
        <template #actions>
          <UiButton v-if="cta !== 'menu'" variant="ghost" size="sm">Log In</UiButton>
          <UiOffCanvas
            v-if="cta === 'menu'"
            :items="links"
            :current="current"
            :side="side"
            :variant="variant"
            size="sm"
            inline
            :container="viewport"
            @select="(value: string) => (current = value)"
          >
            <template #footer>
              <UiButton size="sm">Start Building</UiButton>
              <UiButton variant="secondary" size="sm">Book a Demo</UiButton>
            </template>
          </UiOffCanvas>
        </template>
        <template v-if="cta !== 'menu'" #cta>
          <UiButton size="sm">Start Building</UiButton>
        </template>
      </UiSiteHeader>

      <section class="sample-site-hero">
        <UiChip variant="soft" size="sm" dot pill>New: Insights 2.0</UiChip>
        <h1 class="sample-site-title ui-text-display-2-semibold">Ship the product your customers asked for</h1>
        <p class="sample-site-lede">Acme brings planning, building and measuring into one calm place, so your team can focus on the work.</p>
        <div class="sample-site-actions">
          <UiButton ref="heroCta" size="lg" icon-end="arrow-right">Start Building</UiButton>
          <UiButton variant="secondary" size="lg">Book a Demo</UiButton>
        </div>
        <p v-if="cta === 'absorb'" class="sample-site-hint">Scroll the page: the CTA moves into the header.</p>
      </section>

      <section class="sample-site-features">
        <article v-for="feature in features" :key="feature.title" class="sample-site-feature">
          <div class="sample-site-art" />
          <h2 class="sample-site-feature-title">{{ feature.title }}</h2>
          <p class="sample-site-feature-text">{{ feature.text }}</p>
        </article>
      </section>
      <section class="sample-site-band">
        <div v-for="block in 4" :key="block" class="sample-site-art" />
      </section>
      <SampleDock v-if="dock?.side === 'bottom'" :dock="dock" :links="links" v-model:current="current" />
    </div>
    </div>
  </UiBrowserFrame>
</template>
