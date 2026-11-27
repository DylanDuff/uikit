# Avatar and avatar stack

BoardUI-style avatars over UI SDK's [`Avatar`](../../node_modules/@ui-sdk/vue/docs/components/avatar.md): a round photo, with initials shown while it loads or if it fails. Files: `src/components/UiAvatar.vue` and `UiAvatarStack.vue`; CSS `src/css/components/avatar.css`; meta `avatar.meta.ts` (with the `avatarColorFor` and `initialsOf` helpers).

```vue
<UiAvatar name="Ada Lovelace" />
<UiAvatar name="Ada Lovelace" :src="user.photo" size="lg" />
<UiAvatar name="Ada Lovelace" variant="auto" status="lime" status-label="Online" />

<UiAvatarStack aria-label="Project members" :people="members" :max="4" />
```

## Avatar

| Prop | Values | Default |
| --- | --- | --- |
| `name` | required: the initials and the accessible name | |
| `src` | photo URL. Initials show while it loads, or if it fails | |
| `variant` | initials tint: `neutral`, a hue (`lime` `rose` `yellow` `cyan` `blue` `red`), or `auto` (a stable hue from the name) | `neutral` |
| `size` | `xs` 20 / `sm` 24 / `md` 32 / `lg` 36px (BoardUI's) | `md` |
| `status` | adds a status dot in that colour (status-dot variants) | |
| `statusLabel` | the status, read with the name: "Ada Lovelace, Online" | |
| `decorative` | hides it from assistive tech, when a visible name sits beside it | `false` |

**Accessibility:** the outer `.ui-avatar` is `role="img"` with one name (name plus status) in every loading state. The image and initials inside are `aria-hidden`. The name sits on our own span because UI SDK's `Avatar` root drops `aria-label`.

**Look:**
- **Shape:** round. Initials are semibold: one letter at half the size for `xs` and `sm`, two at 40% for `md` and `lg`.
- **Tints:** neutral is `neutral-200` with `neutral-700` text. A hue is its 200 with its 800 text. Both pass AA, and the pairs are in `pnpm check:contrast`. This is stronger than BoardUI's neutral (500 on 300, about 3:1).
- **Status dot:** a solid dot about 30% of the avatar's size, at the bottom-right, cut into the edge by a 2px ring.

## Avatar stack

| Prop | Values | Default |
| --- | --- | --- |
| `people` | `{ name, src?, variant?, status?, statusLabel? }[]`; people without a `variant` get `auto` | |
| `max` | most avatars shown, including the overflow avatar | `4` |
| `size` | as avatar | `md` |

Avatars overlap by a quarter of their size, each with a 2px ring. Past `max`, the last slot becomes a neutral "+N" avatar whose accessible name lists the hidden people. The root is `role="group"`; name it with `aria-label`.

**Knobs:** `--ui-avatar-size`, `--ui-avatar-bg`, `--ui-avatar-text` and `--ui-avatar-ring`. The ring defaults to `--ui-surface-raised`; set it to whatever surface the avatars sit on.

**Tooltips:** each avatar shows its name in a `UiTooltip`, and the `+N` overflow's tooltip lists the hidden people (it also names the overflow). Tooltip content sits between the avatars as hidden siblings, so the overlap rule is `.ui-avatar ~ .ui-avatar`. See [Tooltip](tooltip.md).

**Animated digits:** the stack's `+N` overflow rolls when the count changes. See [Number](number.md).

**Hooks:** `.ui-avatar` (`[data-variant]`, `[data-size]`), `.ui-avatar-media` (UI SDK's Avatar, `[data-loading-status]`), `.ui-avatar-image`, `.ui-avatar-fallback`, `.ui-avatar-status`, `.ui-avatar-stack` and `.ui-avatar-overflow`.
