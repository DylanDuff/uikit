<script setup lang="ts">
import UiAvatarStack, { type AvatarStackPerson } from "@uikit/components/UiAvatarStack.vue"
import { avatarMeta, samplePortraits } from "@uikit/components/avatar.meta"

/*
 * Avatar stacks per size: initials only, an overflow past `max`, and
 * photos mixed with initials and a status.
 */
const team: AvatarStackPerson[] = [
  { name: "Ada Lovelace" },
  { name: "Grace Hopper" },
  { name: "Alan Turing" },
]

const crowd: AvatarStackPerson[] = [
  ...team,
  { name: "Katherine Johnson" },
  { name: "Edsger Dijkstra" },
  { name: "Barbara Liskov" },
]

const mixed: AvatarStackPerson[] = [
  { name: "Ada Lovelace", src: samplePortraits[0], status: "lime", statusLabel: "Online" },
  { name: "Grace Hopper" },
  { name: "Alan Turing", src: samplePortraits[1] },
  { name: "Katherine Johnson", src: samplePortraits[2] },
]

const columns = [
  { title: "initials", people: team },
  { title: "overflow (max 4)", people: crowd },
  { title: "photos + status", people: mixed },
]
</script>

<template>
  <div class="variant-grid" :style="{ '--variant-columns': columns.length }">
    <span />
    <code v-for="column in columns" :key="column.title" class="variant-grid-heading">{{ column.title }}</code>
    <template v-for="size in avatarMeta.sizes" :key="size">
      <code class="variant-grid-heading">{{ size }}</code>
      <div v-for="column in columns" :key="column.title" class="variant-grid-cell">
        <UiAvatarStack :people="column.people" :size="size" aria-label="Project members" />
      </div>
    </template>
  </div>
</template>
