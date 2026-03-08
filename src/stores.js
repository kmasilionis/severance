import { writable, derived } from 'svelte/store'

// Generate a grid of random numbers 0-9
function generateNumbers(count = 400) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    value: Math.floor(Math.random() * 10),
    binned: null,       // which bin (0-4) this number belongs to, or null
    selected: false,
    x: 0, y: 0,        // position for fly animation
    flying: false,
  }))
}

export const BIN_NAMES = ['WO', 'FC', 'DR', 'MA', 'TE']
export const BIN_LABELS = [
  'Woe',
  'Frolic',
  'Dread',
  'Malice',
  'Temptation',
]

// Each bin needs: quota (how full it needs to be), current count
export const BIN_TARGETS = [60, 80, 70, 75, 65]

export const numbers = writable(generateNumbers(400))
export const selectedIds = writable(new Set())
export const hoveredBin = writable(null)
export const openBin = writable(null)        // which bin is "open" (animating)
export const phase = writable('work')        // 'work' | 'wellness'
export const wellnessMessage = writable('')

export const binCounts = derived(numbers, $numbers => {
  const counts = [0, 0, 0, 0, 0]
  for (const n of $numbers) {
    if (n.binned !== null) counts[n.binned]++
  }
  return counts
})

export const binProgress = derived(binCounts, $counts =>
  $counts.map((c, i) => Math.min(1, c / BIN_TARGETS[i]))
)

export const allComplete = derived(binProgress, $p => $p.every(v => v >= 1))

export function selectNumber(id, toggle = false) {
  selectedIds.update(s => {
    const next = new Set(s)
    if (toggle) {
      next.has(id) ? next.delete(id) : next.add(id)
    } else {
      next.clear()
      next.add(id)
    }
    return next
  })
}

export function clearSelection() {
  selectedIds.set(new Set())
}

export function assignSelectedToBin(binIndex) {
  let assigned = false
  numbers.update(nums => {
    return nums.map(n => {
      if (n.selected && n.binned === null) {
        assigned = true
        return { ...n, selected: false, binned: binIndex }
      }
      return n
    })
  })
  clearSelection()
  return assigned
}

export function selectRange(ids) {
  selectedIds.update(s => {
    const next = new Set(s)
    for (const id of ids) next.add(id)
    return next
  })
}

export function syncSelectionToNumbers() {
  selectedIds.subscribe(ids => {
    numbers.update(nums =>
      nums.map(n => ({ ...n, selected: ids.has(n.id) }))
    )
  })
}
