# Table

`src/components/UiTable.vue` is a native `<table>` for rows of other components (avatars, chips, status dots, meters, checkboxes, buttons), with sortable headers and an optional header bar for filters. UI SDK has no table part. CSS: `src/css/components/table.css`. Playground: `playground/sections/TableSection.vue` (members, usage, invoices).

```vue
<UiTable title="Members" :columns="columns" :rows="shownMembers" v-model:sort="sort" :selected="selectedIds">
  <template #toolbar>
    <UiInput v-model:value="query" size="sm" icon="search" clearable placeholder="Search members" aria-label="Search members" />
    <UiSegmentedControl v-model:value="status" size="sm" :items="statuses" aria-label="Status" />
  </template>
  <template #cell-name="{ row }">
    <div class="ui-table-person">
      <UiAvatar :name="row.name" :src="row.photo" variant="auto" decorative />
      <div class="ui-table-person-text">
        <span>{{ row.name }}</span><span class="ui-table-secondary">{{ row.email }}</span>
      </div>
    </div>
  </template>
  <template #cell-role="{ row }"><UiChip size="sm">{{ row.role }}</UiChip></template>
</UiTable>
```

| Prop | Values | Default |
| --- | --- | --- |
| `columns` | `TableColumn[]`: `{ key, label, align?, width?, hideLabel?, sortable?, sortValue? }` | |
| `rows` | row objects; each column shows `row[key]` unless a slot renders it | |
| `rowKey` | the field that identifies a row (keys, `selected`) | `"id"` |
| `title` | the header bar's title; it names the table (`aria-labelledby`) | |
| `variant` | `card` (bordered, rounded panel; header bar inside; tinted column-header row) or `plain` (rules only) | `card` |
| `density` | `comfortable` / `default` / `compact` rows: 56 / 44 / 36px | `comfortable` |
| `striped` | alternate rows on the muted surface | `false` |
| `selected` | row keys to mark `[data-selected]` (accent tint) | `[]` |
| `emptyText` | the row shown when `rows` is empty, e.g. everything filtered out | `"No results"` |
| `v-model:sort` | `{ key, direction: "ascending" \| "descending" }` or `null` | `null` |

**Slots:**
- `#cell-<key>` (`{ row, value, index }`) renders a cell.
- `#head-<key>` (`{ column }`) renders a header, e.g. a select-all checkbox.
- `#toolbar` sits at the end of the header bar, for filters and actions.

Without a `title`, name the table with `aria-label`.

**Sorting:** a `sortable` column's header becomes a button showing a direction icon (`chevrons-up-down` while unsorted). It cycles ascending → descending → unsorted, and the `th` carries `aria-sort`. Numbers compare numerically; text compares by locale, with numeric parts ("INV-9" before "INV-10"). Use `sortValue(row)` when the shown value isn't the order, such as minutes for "12 min ago", an ISO date, or a role rank. Sorting is client-side over `rows`; for server sorting, read `v-model:sort` and pass rows already sorted.

**Filtering:** happens outside the table. Filter `rows` from toolbar controls and pass the result in. With selection, make select-all act on the filtered rows (see the invoices example).

**Columns and alignment:** `align: "end"` for numbers and amounts (tabular figures throughout), `width` for fixed columns (checkbox `2.5rem`), and `hideLabel` for checkbox or actions columns. A hidden label is transparent text, so screen readers still read it.

**Cell helpers:**
- `.ui-table-person`, `.ui-table-person-text`: an avatar beside a name and a second line.
- `.ui-table-secondary`: muted caption text.
- `.ui-table-muted`: muted text.
- `.ui-table-status`: a dot and its word.

Fields and meters in cells drop their minimum widths.

**Look:** column headers are muted caption text, rows have hairline rules, and cells are vertically centred and don't wrap; a wide table scrolls inside `.ui-table-scroll`. Hover is half-strength `--ui-surface-hover`, a hint lighter than stripes. Selection is accent at 8%, and still shows on striped rows. The card's column-header row uses `--ui-surface-hover`: muted in light, one step up in dark (where muted equals raised).

**Knobs** (on `.ui-table-wrap`): `--ui-table-row-height`, `--ui-table-inset`, `--ui-table-rule`, `--ui-table-head-bg`, `--ui-table-stripe`, `--ui-table-hover` and `--ui-table-selected`.


## In prose

Plain elements inside [`.ui-prose`](prose.md) share this component's rules: the prose selectors are listed beside this component's own in its CSS file, so change them together.
