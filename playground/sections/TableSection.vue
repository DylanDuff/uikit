<script setup lang="ts">
import { computed, ref } from "vue"
import UiAvatar from "@uikit/components/UiAvatar.vue"
import UiButton from "@uikit/components/UiButton.vue"
import UiCheckbox from "@uikit/components/UiCheckbox.vue"
import UiChip from "@uikit/components/UiChip.vue"
import UiInput from "@uikit/components/UiInput.vue"
import UiProgress from "@uikit/components/UiProgress.vue"
import UiSegmentedControl from "@uikit/components/UiSegmentedControl.vue"
import UiStatusDot from "@uikit/components/UiStatusDot.vue"
import UiTable, { type TableColumn } from "@uikit/components/UiTable.vue"
import { samplePortraits } from "@uikit/components/avatar.meta"
import { useSectionControl } from "../canvas/sectionState"

/*
 * Tables holding other kit components: people (avatar, chip, status),
 * usage (meters, deltas) and a selectable list (checkboxes, status chips).
 * Columns sort from their headers; card headers hold filters (search,
 * segmented status). The section pickers set variant, density and stripes
 * on all three.
 */
const variant = useSectionControl("variant", "card")
const density = useSectionControl("density", "comfortable")
const stripes = useSectionControl("stripes", "off")
const options = computed(() => ({
  variant: variant.value as "plain" | "card",
  density: density.value as "compact" | "default" | "comfortable",
  striped: stripes.value === "on",
}))

const roleRank = ["Owner", "Admin", "Editor", "Viewer"]
type Member = (typeof members)[number]
const memberColumns: TableColumn[] = [
  { key: "name", label: "Member", width: "38%", sortable: true },
  { key: "role", label: "Role", sortable: true, sortValue: (row: Member) => roleRank.indexOf(row.role) },
  { key: "status", label: "Status", sortable: true },
  { key: "active", label: "Last Active", sortable: true, sortValue: (row: Member) => row.minutesAgo },
  { key: "actions", label: "Actions", align: "end", hideLabel: true },
]
const members = [
  { id: 1, name: "Ada Lovelace", email: "ada@example.com", src: samplePortraits[0], role: "Owner", status: "online", active: "Now", minutesAgo: 0 },
  { id: 2, name: "Grace Hopper", email: "grace@example.com", src: undefined, role: "Admin", status: "away", active: "12 min ago", minutesAgo: 12 },
  { id: 3, name: "Alan Turing", email: "alan@example.com", src: samplePortraits[1], role: "Editor", status: "offline", active: "Yesterday", minutesAgo: 1440 },
  { id: 4, name: "Katherine Johnson", email: "katherine@example.com", src: undefined, role: "Viewer", status: "online", active: "2 min ago", minutesAgo: 2 },
  { id: 5, name: "Edsger Dijkstra", email: "edsger@example.com", src: samplePortraits[2], role: "Editor", status: "away", active: "1 h ago", minutesAgo: 60 },
]
const memberQuery = ref("")
const memberStatus = ref("all")
const memberStatuses = [
  { value: "all", label: "All" },
  { value: "online", label: "Online" },
  { value: "away", label: "Away" },
  { value: "offline", label: "Offline" },
]
const shownMembers = computed(() => {
  const query = memberQuery.value.trim().toLowerCase()
  return members.filter(
    (member) =>
      (memberStatus.value === "all" || member.status === memberStatus.value) &&
      (!query || `${member.name} ${member.email}`.toLowerCase().includes(query))
  )
})
const statusDot = { online: "lime", away: "yellow", offline: "neutral" } as const
const roleChip = { Owner: "blue", Admin: "cyan", Editor: "neutral", Viewer: "soft" } as const

type Usage = (typeof usage)[number]
const usageColumns: TableColumn[] = [
  { key: "resource", label: "Resource", width: "26%", sortable: true },
  { key: "usage", label: "Usage", width: "34%", sortable: true, sortValue: (row: Usage) => row.used / row.max },
  { key: "used", label: "Used", align: "end" },
  { key: "change", label: "vs Last Month", align: "end", sortable: true },
]
const usage = [
  { id: "storage", resource: "Storage", used: 7.2, max: 10, unit: "GB", change: 12.5 },
  { id: "seats", resource: "Seats", used: 19, max: 20, unit: "", change: 5.6 },
  { id: "api", resource: "API Requests", used: 96, max: 100, unit: "k", change: 31.2 },
  { id: "bandwidth", resource: "Bandwidth", used: 1.4, max: 5, unit: "TB", change: -8.3 },
]

type Invoice = (typeof invoices)[number]
const invoiceColumns: TableColumn[] = [
  { key: "select", label: "Select", width: "2.5rem", hideLabel: true },
  { key: "id", label: "Invoice", sortable: true },
  { key: "date", label: "Date", sortable: true, sortValue: (row: Invoice) => row.issued },
  { key: "status", label: "Status", sortable: true },
  { key: "amount", label: "Amount", align: "end", sortable: true },
]
const invoices = [
  { id: "INV-1042", date: "Nov 24, 2026", issued: "2026-11-24", status: "Paid", amount: 1280 },
  { id: "INV-1041", date: "Nov 17, 2026", issued: "2026-11-17", status: "Due", amount: 640 },
  { id: "INV-1040", date: "Nov 3, 2026", issued: "2026-11-03", status: "Overdue", amount: 2150.5 },
  { id: "INV-1039", date: "Oct 27, 2026", issued: "2026-10-27", status: "Paid", amount: 420 },
  { id: "INV-1038", date: "Oct 13, 2026", issued: "2026-10-13", status: "Paid", amount: 980 },
]
const invoiceStatus = ref("all")
const invoiceStatuses = [
  { value: "all", label: "All" },
  { value: "Paid", label: "Paid" },
  { value: "Due", label: "Due" },
  { value: "Overdue", label: "Overdue" },
]
const shownInvoices = computed(() =>
  invoices.filter((invoice) => invoiceStatus.value === "all" || invoice.status === invoiceStatus.value)
)
const invoiceChip = { Paid: "lime", Due: "yellow", Overdue: "rose" } as const
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })

const selected = ref<string[]>(["INV-1041"])
/** Select-all covers the invoices the filter shows. */
const allSelected = computed(() => {
  const shown = shownInvoices.value.filter((invoice) => selected.value.includes(invoice.id)).length
  return shown === 0 ? false : shown === shownInvoices.value.length ? true : "indeterminate"
})
function toggleAll(checked: boolean | "indeterminate") {
  const ids = shownInvoices.value.map((invoice) => invoice.id)
  selected.value =
    checked === true
      ? [...new Set([...selected.value, ...ids])]
      : selected.value.filter((id) => !ids.includes(id))
}
function toggle(id: string, checked: boolean | "indeterminate") {
  selected.value = checked === true ? [...selected.value, id] : selected.value.filter((value) => value !== id)
}
</script>

<template>
  <div class="table-examples">
    <UiTable title="Members" :columns="memberColumns" :rows="shownMembers" v-bind="options">
      <template #toolbar>
        <UiInput
          v-model:value="memberQuery"
          size="sm"
          icon="search"
          clearable
          clear-label="Clear search"
          type="search"
          placeholder="Search members"
          aria-label="Search members"
        />
        <UiSegmentedControl v-model:value="memberStatus" size="sm" :items="memberStatuses" aria-label="Status" />
      </template>
      <template #cell-name="{ row }">
        <div class="ui-table-person">
          <UiAvatar :name="row.name" :src="row.src" variant="auto" decorative />
          <div class="ui-table-person-text">
            <span>{{ row.name }}</span>
            <span class="ui-table-secondary">{{ row.email }}</span>
          </div>
        </div>
      </template>
      <template #cell-role="{ row }">
        <UiChip :variant="roleChip[row.role as keyof typeof roleChip]" size="sm">{{ row.role }}</UiChip>
      </template>
      <template #cell-status="{ row }">
        <span class="ui-table-status">
          <UiStatusDot :variant="statusDot[row.status as keyof typeof statusDot]" />
          <span class="ui-table-muted" style="text-transform: capitalize">{{ row.status }}</span>
        </span>
      </template>
      <template #cell-active="{ value }">
        <span class="ui-table-muted">{{ value }}</span>
      </template>
      <template #cell-actions="{ row }">
        <UiButton variant="ghost" size="sm" :aria-label="`Edit ${row.name}`">Edit</UiButton>
      </template>
    </UiTable>

    <UiTable title="Usage" :columns="usageColumns" :rows="usage" v-bind="options">
      <template #cell-usage="{ row }">
        <UiProgress
          meter
          size="sm"
          :value="row.used"
          :max="row.max"
          :warning="row.max * 0.8"
          :critical="row.max * 0.95"
          :show-value="false"
          :aria-label="`${row.resource} usage`"
        />
      </template>
      <template #cell-used="{ row }">
        {{ row.used }} <span class="ui-table-muted">/ {{ row.max }} {{ row.unit }}</span>
      </template>
      <template #cell-change="{ row }">
        <UiChip :variant="row.change > 0 ? 'lime' : 'rose'" size="sm">
          {{ row.change > 0 ? "+" : "" }}{{ row.change }}%
        </UiChip>
      </template>
    </UiTable>

    <UiTable title="Invoices" :columns="invoiceColumns" :rows="shownInvoices" :selected="selected" v-bind="options">
      <template #toolbar>
        <UiSegmentedControl v-model:value="invoiceStatus" size="sm" :items="invoiceStatuses" aria-label="Status" />
      </template>
      <template #head-select>
        <UiCheckbox size="sm" :checked="allSelected" aria-label="Select all invoices" @checked-change="toggleAll" />
      </template>
      <template #cell-select="{ row }">
        <UiCheckbox
          size="sm"
          :checked="selected.includes(row.id)"
          :aria-label="`Select ${row.id}`"
          @checked-change="(checked: boolean | 'indeterminate') => toggle(row.id, checked)"
        />
      </template>
      <template #cell-date="{ value }"><span class="ui-table-muted">{{ value }}</span></template>
      <template #cell-status="{ row }">
        <UiChip :variant="invoiceChip[row.status as keyof typeof invoiceChip]" size="sm" dot pill>{{ row.status }}</UiChip>
      </template>
      <template #cell-amount="{ row }">{{ money.format(row.amount) }}</template>
    </UiTable>
  </div>
</template>
