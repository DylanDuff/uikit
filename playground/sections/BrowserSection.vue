<script setup lang="ts">
import UiAvatarStack from "@uikit/components/UiAvatarStack.vue"
import UiBrowserFrame from "@uikit/components/UiBrowserFrame.vue"
import UiButton from "@uikit/components/UiButton.vue"
import UiChip from "@uikit/components/UiChip.vue"
import UiCodeBlock from "@uikit/components/UiCodeBlock.vue"
import { samplePortraits } from "@uikit/components/avatar.meta"

/*
 * Browser frames around kit content: a full window (traffic lights,
 * navigation, a secure address) over a small page, and a minimal one on a
 * local, insecure address (no lock) around a code block.
 */
const team = [
  { name: "Ada Lovelace", src: samplePortraits[0] },
  { name: "Grace Hopper" },
  { name: "Alan Turing", src: samplePortraits[1] },
  { name: "Katherine Johnson" },
  { name: "Edsger Dijkstra" },
]

const snippet = `<UiBrowserFrame url="https://acme.com/projects">
  <ProjectsPage />
</UiBrowserFrame>`
</script>

<template>
  <div class="browser-examples">
    <UiBrowserFrame url="https://acme.com/projects/website?tab=overview" title="Acme project page" class="browser-example">
      <div class="browser-page">
        <div class="browser-page-head">
          <div class="browser-page-title">
            <UiChip variant="lime" size="sm" dot pill>Active</UiChip>
            <span>Website Redesign</span>
          </div>
          <UiButton size="sm">Share</UiButton>
        </div>
        <p class="browser-page-text">A fresh look for the marketing site, rolling out in three stages.</p>
        <div class="browser-page-meta">
          <UiAvatarStack :people="team" size="sm" :max="4" aria-label="Project members" />
          <UiChip size="sm">Design</UiChip>
          <UiChip size="sm">Q1</UiChip>
        </div>
        <div class="browser-page-cards">
          <div v-for="card in 3" :key="card" class="browser-page-card" />
        </div>
      </div>
    </UiBrowserFrame>

    <UiBrowserFrame url="http://localhost:5174/" minimal class="browser-example browser-example-small">
      <div class="browser-page">
        <UiCodeBlock :code="snippet" language="vue" filename="App.vue" :line-numbers="false" />
      </div>
    </UiBrowserFrame>
  </div>
</template>
