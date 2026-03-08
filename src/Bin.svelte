<script>
  import { createEventDispatcher } from 'svelte'
  import { tweened } from 'svelte/motion'
  import { cubicOut } from 'svelte/easing'

  export let name
  export let label
  export let count
  export let target
  export let progress
  export let active

  const dispatch = createEventDispatcher()

  let open = false
  let animating = false

  // Animate the fill bar
  const tweenedProgress = tweened(0, { duration: 500, easing: cubicOut })
  $: tweenedProgress.set(progress)

  // ASCII bin frames: closed → open
  const FRAMES_OPEN = [
    `[_____]`,
    `[/   \\]`,
    `[|   |]`,
  ]

  const FRAMES_CLOSE = [
    `[|   |]`,
    `[\\___/]`,
    `[_____]`,
  ]

  let binFrame = FRAMES_OPEN[0]

  async function playAnimation(frames) {
    animating = true
    for (const f of frames) {
      binFrame = f
      await new Promise(r => setTimeout(r, 80))
    }
    animating = false
  }

  async function handleClick() {
    if (!active || animating) return
    open = true
    await playAnimation(FRAMES_OPEN)
    dispatch('assign')
    await new Promise(r => setTimeout(r, 150))
    await playAnimation(FRAMES_CLOSE)
    open = false
  }

  $: complete = progress >= 1
</script>

<div
  class="bin"
  class:active
  class:open
  class:complete
  on:click={handleClick}
  role="button"
  tabindex={active ? 0 : -1}
  on:keydown={e => e.key === 'Enter' && handleClick()}
  aria-label="Bin {name} — {label}"
>
  <div class="bin-top">
    <span class="bin-name">{name}</span>
    <span class="bin-label">{label}</span>
    <span class="bin-count">{count}/{target}</span>
  </div>

  <div class="ascii-bin">{binFrame}</div>

  <div class="fill-track">
    <div class="fill-bar" style="width:{$tweenedProgress * 100}%"></div>
  </div>

  {#if complete}
    <div class="complete-badge">✓ FULL</div>
  {/if}
</div>

<style>
  .bin {
    border: 1px solid #1e2e1e;
    border-radius: 2px;
    padding: 8px 10px;
    cursor: default;
    transition: border-color 0.15s, background 0.15s;
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  .bin.active {
    cursor: pointer;
    border-color: #3a5a3a;
  }

  .bin.active:hover {
    background: #0c1a0c;
    border-color: #5a8a5a;
  }

  .bin.open {
    border-color: #7ab87a;
    background: #0d220d;
  }

  .bin.complete {
    border-color: #4a9a4a;
  }

  .bin-top {
    display: flex;
    align-items: baseline;
    gap: 6px;
  }

  .bin-name {
    font-size: 12px;
    font-weight: bold;
    color: #7ab87a;
    letter-spacing: 0.1em;
  }

  .bin-label {
    font-size: 9px;
    color: #4a6a4a;
    flex: 1;
  }

  .bin-count {
    font-size: 9px;
    color: #4a6a4a;
  }

  .ascii-bin {
    font-size: 11px;
    color: #3a6a3a;
    letter-spacing: 0.05em;
    transition: color 0.1s;
  }

  .bin.open .ascii-bin {
    color: #7ab87a;
  }

  .fill-track {
    height: 4px;
    background: #1a2a1a;
    border-radius: 1px;
    overflow: hidden;
  }

  .fill-bar {
    height: 100%;
    background: #4a9a4a;
    transition: width 0.4s ease;
  }

  .bin.complete .fill-bar {
    background: #7ab87a;
  }

  .complete-badge {
    font-size: 8px;
    color: #7ab87a;
    letter-spacing: 0.15em;
    text-align: right;
  }
</style>
