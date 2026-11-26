<script setup lang="ts">
import UiButton from "@uikit/components/UiButton.vue"
import UiCombobox from "@uikit/components/UiCombobox.vue"
import UiIcon from "@uikit/components/UiIcon.vue"
import UiPopover from "@uikit/components/UiPopover.vue"
import UiSelect from "@uikit/components/UiSelect.vue"
import { comboboxMeta } from "@uikit/components/combobox.meta"
import { selectMeta } from "@uikit/components/select.meta"
import { PopoverClose } from "@ui-sdk/vue/popover"

/*
 * The shared popup layer (popup.css) in one place. Each column has a live
 * component (opens the real top-layer popup) above a static specimen: the
 * same classes rendered inline and always open, so all popups sit side by
 * side and zoom with the canvas. Change popup.css or --ui-popup-* and every
 * specimen and live popup changes together.
 */
const roles = selectMeta.states.selected.props.items
const frameworks = comboboxMeta.states.selected.props.items
</script>

<template>
  <div class="popup-columns">
    <div class="popup-column">
      <code class="popup-column-title">select menu</code>
      <UiSelect :items="roles" placeholder="Choose a role">Role</UiSelect>
      <div class="ui-popup ui-popup-list" data-static role="presentation">
        <div class="ui-popup-item">Viewer</div>
        <div class="ui-popup-item" data-highlighted>Editor</div>
        <div class="ui-popup-item" data-selected>
          Admin
          <span class="ui-popup-item-indicator"><UiIcon name="check" /></span>
        </div>
        <div class="ui-popup-separator" />
        <div class="ui-popup-group-label">Restricted</div>
        <div class="ui-popup-item" data-disabled>Owner</div>
      </div>
    </div>

    <div class="popup-column">
      <code class="popup-column-title">combobox</code>
      <UiCombobox :items="frameworks" placeholder="Search frameworks…">Framework</UiCombobox>
      <div class="ui-popup ui-popup-list" data-static role="presentation">
        <div class="ui-popup-item" data-highlighted><span><mark>N</mark>uxt</span></div>
        <div class="ui-popup-item" data-selected>
          <span><mark>N</mark>ext.js</span>
          <span class="ui-popup-item-indicator"><UiIcon name="check" /></span>
        </div>
      </div>
      <div class="ui-popup ui-popup-list" data-static role="presentation">
        <div class="ui-popup-empty" data-empty>No results</div>
      </div>
    </div>

    <div class="popup-column">
      <code class="popup-column-title">popover</code>
      <UiPopover title="Share this page" description="Anyone with the link can view it.">
        Share
        <template #content>
          <div class="ui-popup-actions">
            <PopoverClose class="ui-button" data-variant="ghost" data-size="sm">Cancel</PopoverClose>
            <PopoverClose class="ui-button" data-variant="primary" data-size="sm">Copy link</PopoverClose>
          </div>
        </template>
      </UiPopover>
      <div class="ui-popup ui-popup-panel" data-static role="presentation">
        <p class="ui-popup-title">Share this page</p>
        <p class="ui-popup-description">Anyone with the link can view it.</p>
        <div class="ui-popup-actions">
          <UiButton variant="ghost" size="sm">Cancel</UiButton>
          <UiButton size="sm">Copy link</UiButton>
        </div>
      </div>
    </div>
  </div>
</template>
