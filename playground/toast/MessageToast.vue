<script setup lang="ts">
import { ToastAction, ToastClose, type ToastData } from "@ui-sdk/vue/toast"
import ButtonContent from "@uikit/components/ButtonContent.vue"
import UiAvatar from "@uikit/components/UiAvatar.vue"
import { buttonHooks } from "@uikit/components/button"
import { samplePortraits } from "@uikit/components/avatar.meta"

/*
 * Custom toast content (customToast): a message preview with an avatar.
 * It brings its own layout but reuses the toast's parts: the action part
 * shows the toast's `action` (Reply), and a close part its `cancel`, so
 * they dismiss, go pending and are reachable with the shortcut.
 */
defineProps<{ name: string; message: string; toast: ToastData }>()
</script>

<template>
  <div class="message-toast">
    <UiAvatar :name="name" :src="samplePortraits[1]" status="lime" status-label="Online" decorative />
    <div class="message-toast-text">
      <strong class="ui-text-body-medium">{{ name }}</strong>
      <span class="ui-text-caption-1-regular">{{ message }}</span>
      <div class="message-toast-buttons">
        <ToastAction class="ui-button" v-bind="buttonHooks({ variant: 'primary', size: 'sm' })">
          <ButtonContent>{{ toast.action?.label }}</ButtonContent>
        </ToastAction>
        <ToastClose class="ui-button" v-bind="buttonHooks({ variant: 'ghost', size: 'sm' })">
          <ButtonContent>{{ toast.cancel?.label }}</ButtonContent>
        </ToastClose>
      </div>
    </div>
  </div>
</template>
