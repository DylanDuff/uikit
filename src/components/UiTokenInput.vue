<script setup lang="ts">
import { computed, type PropType } from "vue"
import { Field, FieldDescription, FieldError, FieldLabel } from "@ui-sdk/vue/field"
import {
  TokenInput,
  TokenInputEditor,
  TokenInputToken,
  TokenInputTokenRemove,
  type Token,
} from "@ui-sdk/vue/token-input"
import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuGroup,
  TriggerMenuGroupLabel,
  TriggerMenuItem,
  TriggerMenuItemIcon,
  TriggerMenuList,
  type TriggerBoundary,
  type TriggerDefinition,
} from "@ui-sdk/vue/trigger-menu"
import { normalizeOptions, type ListOption, type NormalizedOption } from "./options"
import PopupItemContent from "./PopupItemContent.vue"
import UiIcon from "./UiIcon.vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/field.css"
import "../css/components/text-entry.css"
import "../css/components/control.css"
import "../css/components/token-input.css"
import "../css/components/popup.css"
import "../css/components/scrollbar.css"

/**
 * A trigger: a character that opens suggestions, and the tokens they insert.
 * `items` are list options (icon, description, keywords), shared with every
 * other popup list.
 */
export interface TokenTrigger {
  char: string
  /** The token type choosing an item inserts, e.g. "file", "mention", "command". */
  type: string
  /** Heading over the suggestions, e.g. "Files". */
  title?: string
  items: ListOption[]
  /** Where a match may start; "start" = only at the very start, as for commands. */
  boundary?: TriggerBoundary
  /** Token colour: neutral (default) or accent. */
  tone?: "neutral" | "accent"
  /** Keeps the menu open with this message when nothing matches. */
  emptyText?: string
}

/*
 * A prompt field that mixes text and tokens (BoardUI's Token Input): UI
 * SDK's TokenInput with a TriggerMenu. Typing a trigger (@, /, #…) opens
 * suggestions at the caret, rendered with the shared popup layer (the same
 * items as select, combobox and the command palette); choosing one inserts
 * an atomic token chip. Backspace removes a chip, arrows cross it in one
 * press, undo covers chips. The default slot is the label. Other attrs
 * (value, defaultValue, v-model:value, name, submitShortcut, tokenDeletion,
 * disabled, readOnly, @submit, @value-change…) go to TokenInput.
 */
defineOptions({ inheritAttrs: false })

const props = defineProps({
  ...themeProps,
  triggers: { type: Array as PropType<TokenTrigger[]>, required: true },
  placeholder: { type: String, default: undefined },
  /** Show a remove button on each token (Backspace always removes). */
  removable: { type: Boolean, default: false },
  description: { type: String, default: undefined },
  invalid: { type: Boolean, default: undefined },
  error: { type: String, default: undefined },
})

/** Normalised options per trigger, and a lookup for each token's icon and tone. */
const resolved = computed(() =>
  props.triggers.map((trigger) => ({ ...trigger, options: normalizeOptions(trigger.items) }))
)

const menuTriggers = computed<TriggerDefinition[]>(() =>
  resolved.value.map(({ char, type, boundary, options }) => ({
    char,
    type,
    boundary,
    items: options.map(({ value, label, keywords, disabled }) => ({ value, label, keywords, disabled })),
  }))
)

const triggerFor = (char: string | null) => resolved.value.find((trigger) => trigger.char === char)

function optionFor(trigger: string | null, value: unknown): NormalizedOption | undefined {
  return triggerFor(trigger)?.options.find((option) => option.value === value)
}

function tokenLook(token: Token) {
  const trigger = resolved.value.find((candidate) => candidate.type === token.type)
  return {
    tone: trigger?.tone ?? "neutral",
    icon: trigger?.options.find((option) => option.value === token.value)?.icon,
  }
}

const parts = { icon: TriggerMenuItemIcon, text: "span" }
</script>

<template>
  <Field class="ui-field ui-control-field" :invalid="invalid" :data-theme="theme">
    <FieldLabel v-if="$slots.default"><slot /></FieldLabel>
    <div class="ui-control ui-token-input">
      <TokenInput v-bind="$attrs">
        <TokenInputEditor class="ui-token-input-editor ui-scrollbar" :placeholder="placeholder" />
        <TriggerMenu :triggers="menuTriggers" auto-highlight>
          <TriggerMenuContent v-slot="{ state: menu }" class="ui-popup ui-popup-list ui-scrollbar ui-token-menu" :side-offset="6">
            <TriggerMenuEmpty v-if="triggerFor(menu.trigger)?.emptyText" class="ui-popup-empty">
              {{ triggerFor(menu.trigger)?.emptyText }}
            </TriggerMenuEmpty>
            <TriggerMenuList v-slot="{ state: list }">
              <!-- One group per trigger, headed by its title (e.g. "Files"). -->
              <TriggerMenuGroup class="ui-popup-group">
                <TriggerMenuGroupLabel v-if="triggerFor(menu.trigger)?.title" class="ui-popup-group-label">
                  {{ triggerFor(menu.trigger)?.title }}
                </TriggerMenuGroupLabel>
                <template v-for="item in list.items as { value: string; label: string }[]" :key="item.value">
                  <TriggerMenuItem
                    v-if="optionFor(menu.trigger, item.value)"
                    :value="item.value"
                    :label="item.label"
                    :disabled="optionFor(menu.trigger, item.value)!.disabled"
                    class="ui-popup-item"
                  >
                    <PopupItemContent :option="optionFor(menu.trigger, item.value)!" :parts="parts" />
                  </TriggerMenuItem>
                </template>
              </TriggerMenuGroup>
            </TriggerMenuList>
          </TriggerMenuContent>
        </TriggerMenu>
        <template #token="{ token }">
          <TokenInputToken class="ui-token" :data-tone="tokenLook(token).tone">
            <UiIcon v-if="tokenLook(token).icon" :name="tokenLook(token).icon!" />
            <span class="ui-token-label">{{ token.label }}</span>
            <TokenInputTokenRemove v-if="removable" class="ui-token-remove">
              <UiIcon name="x" />
            </TokenInputTokenRemove>
          </TokenInputToken>
        </template>
      </TokenInput>
    </div>
    <FieldDescription v-if="description">{{ description }}</FieldDescription>
    <FieldError :match="invalid ? true : undefined">
      <template v-if="error">{{ error }}</template>
    </FieldError>
  </Field>
</template>
