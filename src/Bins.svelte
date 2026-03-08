<script>
  import { selectedIds, openBin, binCounts, binProgress, BIN_NAMES, BIN_LABELS, BIN_TARGETS, assignSelectedToBin } from './stores.js'
  import Bin from './Bin.svelte'

  let hasSelection = false
  selectedIds.subscribe(s => { hasSelection = s.size > 0 })

  function onBinClick(i) {
    if (!hasSelection) return
    assignSelectedToBin(i)
  }

  function onKeydown(e) {
    const key = e.key
    if (key >= '1' && key <= '5') {
      const idx = Number(key) - 1
      onBinClick(idx)
    }
  }
</script>

<svelte:window on:keydown={onKeydown} />

<aside class="bins-panel">
  <div class="panel-title">BINS</div>
  <div class="hint">
    {#if hasSelection}
      Click a bin or press <kbd>1</kbd>–<kbd>5</kbd>
    {:else}
      Select numbers to assign
    {/if}
  </div>

  <div class="bins-list">
    {#each BIN_NAMES as name, i}
      <Bin
        index={i}
        name={name}
        label={BIN_LABELS[i]}
        count={$binCounts[i]}
        target={BIN_TARGETS[i]}
        progress={$binProgress[i]}
        active={hasSelection}
        on:assign={() => onBinClick(i)}
      />
    {/each}
  </div>
</aside>

<style>
  .bins-panel {
    width: 220px;
    flex-shrink: 0;
    border-left: 1px solid #1a2a1a;
    background: #070d07;
    display: flex;
    flex-direction: column;
    padding: 16px 12px;
    gap: 10px;
  }

  .panel-title {
    font-size: 10px;
    letter-spacing: 0.2em;
    color: #4a6a4a;
  }

  .hint {
    font-size: 10px;
    color: #3a5a3a;
    min-height: 14px;
  }

  kbd {
    font-family: inherit;
    font-size: 10px;
    background: #1a2a1a;
    border: 1px solid #3a5a3a;
    padding: 0 3px;
    border-radius: 2px;
    color: #7ab87a;
  }

  .bins-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 1;
  }
</style>
