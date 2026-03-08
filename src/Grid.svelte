<script>
  import { numbers, selectedIds, selectNumber, clearSelection, selectRange } from './stores.js'

  let gridEl
  // Rubber-band selection state
  let dragging = false
  let dragStart = null
  let dragRect = null
  let cellEls = {}

  function getGridRect() {
    return gridEl?.getBoundingClientRect()
  }

  function onMouseDown(e) {
    if (e.button !== 0) return
    // If clicking directly on a number cell, handle via cell click
    if (e.target.closest('.cell')) return

    dragging = true
    dragStart = { x: e.clientX, y: e.clientY }
    dragRect = { x: e.clientX, y: e.clientY, w: 0, h: 0 }
    if (!e.shiftKey) clearSelection()
    e.preventDefault()
  }

  function onMouseMove(e) {
    if (!dragging) return
    const x = Math.min(e.clientX, dragStart.x)
    const y = Math.min(e.clientY, dragStart.y)
    const w = Math.abs(e.clientX - dragStart.x)
    const h = Math.abs(e.clientY - dragStart.y)
    dragRect = { x, y, w, h }

    // Find all cells within the rect
    const inRange = []
    for (const [id, el] of Object.entries(cellEls)) {
      if (!el) continue
      const r = el.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      if (cx >= x && cx <= x + w && cy >= y && cy <= y + h) {
        inRange.push(Number(id))
      }
    }
    selectRange(inRange)
  }

  function onMouseUp(e) {
    dragging = false
    dragRect = null
  }

  function onCellClick(e, id) {
    const toggle = e.ctrlKey || e.metaKey || e.shiftKey
    selectNumber(id, toggle)
  }

  $: unbinned = $numbers.filter(n => n.binned === null)
</script>

<svelte:window on:mousemove={onMouseMove} on:mouseup={onMouseUp} />

<div
  class="grid-area"
  bind:this={gridEl}
  on:mousedown={onMouseDown}
  role="grid"
  aria-label="Number grid"
  tabindex="-1"
>
  <div class="grid">
    {#each unbinned as num (num.id)}
      {@const sel = $selectedIds.has(num.id)}
      <button
        class="cell"
        class:selected={sel}
        bind:this={cellEls[num.id]}
        on:click={e => onCellClick(e, num.id)}
        aria-pressed={sel}
        aria-label="Number {num.value}"
      >
        {num.value}
      </button>
    {/each}
  </div>

  {#if dragging && dragRect && dragRect.w > 4}
    <div
      class="drag-rect"
      style="
        left:{dragRect.x}px;
        top:{dragRect.y}px;
        width:{dragRect.w}px;
        height:{dragRect.h}px;
      "
    ></div>
  {/if}
</div>

<style>
  .grid-area {
    flex: 1;
    overflow-y: auto;
    padding: 24px;
    user-select: none;
    position: relative;
  }

  .grid {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    align-content: flex-start;
  }

  .cell {
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Courier New', Courier, monospace;
    font-size: 16px;
    color: #8ab88a;
    background: transparent;
    border: 1px solid #1e2e1e;
    border-radius: 2px;
    cursor: pointer;
    transition: color 0.1s, border-color 0.1s, background 0.1s;
    line-height: 1;
    padding: 0;
  }

  .cell:hover {
    color: #aad4aa;
    border-color: #3a5a3a;
    background: #0e1a0e;
  }

  .cell.selected {
    color: #d4f4d4;
    background: #0d2a0d;
    border-color: #5a9a5a;
    box-shadow: 0 0 6px rgba(90, 154, 90, 0.4);
  }

  .drag-rect {
    position: fixed;
    border: 1px solid #5a9a5a;
    background: rgba(90, 154, 90, 0.08);
    pointer-events: none;
    z-index: 100;
  }
</style>
