<script setup lang="ts">
import { ref } from "vue"
import { createDrawerController } from "@ui-sdk/vue/drawer"
import UiButton from "@uikit/components/UiButton.vue"
import UiDialog from "@uikit/components/UiDialog.vue"
import UiDialogClose from "@uikit/components/UiDialogClose.vue"
import UiDialogOutlet from "@uikit/components/UiDialogOutlet.vue"
import UiInput from "@uikit/components/UiInput.vue"
import UiProse from "@uikit/components/UiProse.vue"
import UiTextarea from "@uikit/components/UiTextarea.vue"
import type { DialogPresentationSetting } from "@uikit/components/dialog.meta"
import { useSectionControl } from "../canvas/sectionState"

/*
 * UiDialog examples: each card opens a real dialog (centred) or sheet
 * (below 48rem, or forced by the header's presentation picker). The last
 * card is a UiDialogOutlet: it steps back while its sheet is up.
 */
const presentation = useSectionControl("presentation", "auto")

const wait = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds))

const deleted = ref("")
function onDeleteChange(open: boolean, details: { returnValue?: string }) {
  if (!open) {
    deleted.value = details.returnValue === "delete" ? "Project deleted." : "Kept the project."
  }
}

const profile = ref({ name: "Hollis Grant", username: "hollis", bio: "Designs type and tools." })
const saved = ref("")
async function saveProfile() {
  await wait(900)
  saved.value = `Saved ${profile.value.name}.`
}

const notes = [
  "Dialogs now adapt to the screen: a centred card on desktop and a bottom sheet on phones, from one component.",
  "The sheet follows your finger with the same springs as a system sheet. Flick it down to close it; pull it up past its top and it resists, then settles back.",
  "Long content scrolls inside the sheet. Pull down once it's at the top and the same gesture moves the sheet, so closing a long sheet never takes two tries.",
  "The page behind dims as the sheet rises and lightens as you drag it away. An outlet can also step the page back, like iOS.",
  "Snap points let a sheet rest at half height and full height. Press the grip, or focus it and use the arrow keys, Home and End.",
  "Focus stays inside while it's open and returns to the button that opened it. Escape and a press outside close it.",
  "On phones the safe areas are respected: the sheet keeps clear of the home indicator and leaves room under the status bar.",
  "With reduced motion, sheets fade in and out instead of sliding, and the dialog appears without scaling.",
]

const places = [
  { name: "Blue Bottle Coffee", detail: "Coffee · 0.2 mi" },
  { name: "Tartine Bakery", detail: "Bakery · 0.4 mi" },
  { name: "Dolores Park", detail: "Park · 0.5 mi" },
  { name: "Mission Dolores", detail: "Landmark · 0.6 mi" },
  { name: "Ritual Coffee Roasters", detail: "Coffee · 0.7 mi" },
  { name: "Bi-Rite Creamery", detail: "Ice cream · 0.7 mi" },
  { name: "Alamo Square", detail: "Park · 1.1 mi" },
  { name: "The Castro Theatre", detail: "Cinema · 1.2 mi" },
  { name: "Ferry Building", detail: "Market · 2.3 mi" },
  { name: "Coit Tower", detail: "Landmark · 2.9 mi" },
  { name: "Golden Gate Park", detail: "Park · 3.0 mi" },
  { name: "Lands End", detail: "Trail · 5.4 mi" },
]

const compose = createDrawerController()
const message = ref("")
const composing = ref(false)
</script>

<template>
  <div class="dialog-examples">
    <div class="dialog-example">
      <code class="dialog-example-title">confirm</code>
      <p class="dialog-example-note">{{ deleted || "A short question with a destructive action." }}</p>
      <UiDialog
        title="Delete this project?"
        description="Its pages, files and history are removed for everyone. This can't be undone."
        size="sm"
        :presentation="presentation as DialogPresentationSetting"
        @open-change="onDeleteChange"
      >
        <template #trigger>Delete Project</template>
        <template #footer>
          <UiDialogClose value="cancel">Cancel</UiDialogClose>
          <UiDialogClose variant="danger" value="delete" :action="() => wait(700)">Delete</UiDialogClose>
        </template>
      </UiDialog>
    </div>

    <div class="dialog-example">
      <code class="dialog-example-title">form</code>
      <p class="dialog-example-note">{{ saved || "Fields, with a save that keeps it open while it runs." }}</p>
      <UiDialog
        title="Edit profile"
        description="This is how others see you."
        :presentation="presentation as DialogPresentationSetting"
      >
        <template #trigger>Edit Profile</template>
        <div class="dialog-form">
          <UiInput v-model:value="profile.name" autocomplete="name">Name</UiInput>
          <UiInput v-model:value="profile.username" icon="user">Username</UiInput>
          <UiTextarea v-model:value="profile.bio" :rows="3">Bio</UiTextarea>
        </div>
        <template #footer>
          <UiDialogClose>Cancel</UiDialogClose>
          <UiDialogClose variant="primary" value="save" :action="saveProfile">Save Changes</UiDialogClose>
        </template>
      </UiDialog>
    </div>

    <div class="dialog-example">
      <code class="dialog-example-title">long content</code>
      <p class="dialog-example-note">The body scrolls; at its top, a pull moves the sheet.</p>
      <UiDialog
        title="What's new"
        description="Everything new in dialogs."
        initial-focus="content"
        :presentation="presentation as DialogPresentationSetting"
      >
        <template #trigger>Release Notes</template>
        <UiProse size="sm">
          <p v-for="(note, index) in [...notes, ...notes]" :key="index">{{ note }}</p>
        </UiProse>
        <template #footer>
          <UiDialogClose variant="primary">Got It</UiDialogClose>
        </template>
      </UiDialog>
    </div>

    <div class="dialog-example">
      <code class="dialog-example-title">snap points</code>
      <p class="dialog-example-note">As a sheet it rests at half or full height.</p>
      <UiDialog
        title="Places nearby"
        description="Drag the sheet, or press its grip, to see more."
        :snap-points="[0.5, 1]"
        :presentation="presentation as DialogPresentationSetting"
      >
        <template #trigger>Find a Place</template>
        <ul class="dialog-places">
          <li v-for="place in places" :key="place.name">
            <span>{{ place.name }}</span>
            <span class="dialog-place-detail">{{ place.detail }}</span>
          </li>
        </ul>
      </UiDialog>
    </div>

    <!-- The dialog sits beside its outlet, never inside it; a button opens it. -->
    <UiDialogOutlet :controller="compose" class="dialog-example dialog-example-outlet">
      <code class="dialog-example-title">outlet</code>
      <p class="dialog-example-note">This card steps back while its sheet is up.</p>
      <UiButton variant="secondary" @click="composing = true">Compose</UiButton>
    </UiDialogOutlet>
    <UiDialog
      v-model:open="composing"
      title="New message"
      description="Write a quick note to the team."
      :sheet-controller="compose"
      :presentation="presentation as DialogPresentationSetting"
    >
      <UiTextarea v-model:value="message" :rows="4" placeholder="What's new?">Message</UiTextarea>
      <template #footer>
        <UiDialogClose>Discard</UiDialogClose>
        <UiDialogClose variant="primary" value="send">Send</UiDialogClose>
      </template>
    </UiDialog>
  </div>
</template>
