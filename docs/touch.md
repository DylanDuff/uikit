# Touch and mobile

Kit-wide behaviour that makes components feel native on phones and tablets.

| Concern | Where | Rule |
| --- | --- | --- |
| Tap highlight | `src/css/base/reset.css` | `html { -webkit-tap-highlight-color: transparent }`. It's inherited, so no component sets it. Feedback comes from `:focus-visible` rings and each component's pressed state |
| Double-tap zoom | `src/css/base/reset.css` | `html { touch-action: manipulation }`. Pinch zoom still works; an element that handles its own gestures sets a stricter `touch-action` (the playground stage uses `none`) |
| iOS focus zoom | `src/css/components/text-entry.css` | Below `48rem`, every text-entry element (inputs, textareas, selects, contenteditable editors) gets `font-size: max(1rem, 1em)`, so iOS Safari never zooms on focus. Desktop keeps the smaller sm/md sizes |

## Text entry floor

iOS Safari zooms into a focused field whose text is under 16px. The kit's sm (12px) and md (14px) controls would trigger that, so `text-entry.css` raises them to 1rem on small viewports; sizes already 16px or more (lg, OTP) keep theirs.

- It targets elements, not component classes, so new inputs are covered without changes. Non-text input types (checkbox, radio, range, color, file, buttons, hidden) and `contenteditable="false"` are skipped.
- It is the last import in the `uikit.components` layer and its selector is `(0,2,0)`, which beats every component's single-class rule. Keep both true if you move it.
- New text-entry components should keep `font: inherit` or a size knob on the element; don't raise specificity above one class or the floor stops applying.
