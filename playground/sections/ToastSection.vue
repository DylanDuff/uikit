<script setup lang="ts">
import { onUnmounted } from "vue"
import UiButton from "@uikit/components/UiButton.vue"
import UiToaster from "@uikit/components/UiToaster.vue"
import { createToaster, customToast } from "@uikit/components/toast"
import { useSectionControl } from "../canvas/sectionState"
import MessageToast from "../toast/MessageToast.vue"

/*
 * Working toasts: each button sends one kind to a toaster of the
 * section's own (its own queue, so nothing else in the playground mixes
 * in). They show at the viewport's edge, not on the canvas. Pickers move
 * the stack and switch the close button, rich colours and expansion.
 */
const side = useSectionControl("side", "bottom")
const align = useSectionControl("align", "end")
const close = useSectionControl("close button", "off")
const colours = useSectionControl("colours", "plain")
const stack = useSectionControl("stack", "collapsed")

const toast = createToaster()
onUnmounted(() => toast.dismiss())

const wait = (ms: number, fails = false) =>
  new Promise<void>((resolve, reject) => setTimeout(() => (fails ? reject(new Error("Network error")) : resolve()), ms))

let saves = 0
function promise() {
  const fails = saves++ % 2 === 1
  toast.promise(() => wait(1800, fails), {
    loading: "Saving changes…",
    success: { title: "Changes saved", description: "Everyone on the project can see them." },
    error: { title: "Couldn't save changes", description: "Check your connection and try again.", action: { label: "Retry", onAction: promise } },
  })
}

function progress() {
  const id = toast.loading("Uploading report.pdf… 0%", { id: "upload" })
  let percent = 0
  const timer = setInterval(() => {
    percent += 20
    const done = percent >= 100
    const open = toast.update(id, done ? { title: "Report uploaded", type: "success", duration: 4000 } : { title: `Uploading report.pdf… ${percent}%` })
    if (done || !open) {
      clearInterval(timer)
    }
  }, 600)
}

const examples: { label: string; run: () => void }[] = [
  { label: "Default", run: () => toast("Event created", { description: "Friday, June 12 at 10:00 AM" }) },
  { label: "Success", run: () => toast.success("Changes saved") },
  { label: "Info", run: () => toast.info("A new version is available", { description: "Reload to get the latest features." }) },
  { label: "Warning", run: () => toast.warning("Storage is almost full", { description: "You've used 92% of 10 GB." }) },
  { label: "Error", run: () => toast.error("Couldn't send the invoice", { description: "The card was declined." }) },
  { label: "Loading", run: progress },
  { label: "Promise", run: promise },
  {
    label: "Action",
    run: () =>
      toast("File deleted", {
        description: "Q3 report.pdf",
        action: { label: "Undo", onAction: () => wait(1200) },
      }),
  },
  {
    label: "Persistent",
    run: () =>
      toast("Your session expires in 5 minutes", {
        duration: Infinity,
        dismissible: false,
        cancel: { label: "Dismiss" },
        action: { label: "Stay signed in", onAction: () => wait(800) },
      }),
  },
  {
    label: "Custom",
    run: () =>
      customToast(
        MessageToast,
        { name: "Hollis Grant", message: "Can you review the launch plan before Friday?" },
        {
          title: "Hollis Grant",
          description: "Can you review the launch plan before Friday?",
          duration: 8000,
          action: { label: "Reply", onAction: () => wait(600) },
          cancel: { label: "Mark read" },
        },
        toast
      ),
  },
]
</script>

<template>
  <div class="toast-showcase">
    <div class="toast-showcase-buttons">
      <UiButton v-for="example in examples" :key="example.label" variant="secondary" size="sm" @click="example.run">
        {{ example.label }}
      </UiButton>
    </div>
    <div class="toast-showcase-footer">
      <UiButton variant="ghost" size="sm" icon-start="x" @click="toast.dismiss()">Dismiss all</UiButton>
      <span class="ui-text-caption-1-regular toast-showcase-hint">Hover to fan out, swipe to dismiss, Alt+T to focus.</span>
    </div>
    <UiToaster
      :toaster="toast"
      :side="side as 'top' | 'bottom'"
      :align="align as 'start' | 'center' | 'end'"
      :close-button="close === 'on'"
      :rich-colors="colours === 'rich'"
      :expanded="stack === 'expanded' || undefined"
      shortcut="alt+t"
    />
  </div>
</template>
