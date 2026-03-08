<script>
  import { wellnessMessage, phase, numbers, selectedIds } from './stores.js'
  import { onMount } from 'svelte'
  import { tweened } from 'svelte/motion'
  import { cubicOut } from 'svelte/easing'

  const opacity = tweened(0, { duration: 1200, easing: cubicOut })
  onMount(() => opacity.set(1))

  function reset() {
    // Re-generate numbers and go back to work
    numbers.set(generateNumbers(400))
    selectedIds.set(new Set())
    phase.set('work')
  }

  function generateNumbers(count) {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      value: Math.floor(Math.random() * 10),
      binned: null,
      selected: false,
    }))
  }

  const ART = `
  ██╗    ██╗███████╗██╗     ██╗         ██████╗  ██████╗ ███╗   ██╗███████╗
  ██║    ██║██╔════╝██║     ██║         ██╔══██╗██╔═══██╗████╗  ██║██╔════╝
  ██║ █╗ ██║█████╗  ██║     ██║         ██║  ██║██║   ██║██╔██╗ ██║█████╗
  ██║███╗██║██╔══╝  ██║     ██║         ██║  ██║██║   ██║██║╚██╗██║██╔══╝
  ╚███╔███╔╝███████╗███████╗███████╗    ██████╔╝╚██████╔╝██║ ╚████║███████╗
   ╚══╝╚══╝ ╚══════╝╚══════╝╚══════╝    ╚═════╝  ╚═════╝ ╚═╝  ╚═══╝╚══════╝
  `
</script>

<div class="wellness" style="opacity:{$opacity}">
  <div class="inner">
    <pre class="art">{ART}</pre>
    <p class="message">{$wellnessMessage}</p>
    <div class="divider">─────────────────────────────────</div>
    <p class="sub">You have completed today's refinement quota.</p>
    <p class="sub">Your hard work is acknowledged by Lumon Industries.</p>
    <button class="again" on:click={reset}>Begin New Session</button>
  </div>
</div>

<style>
  .wellness {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100vh;
    width: 100vw;
    background: #040804;
  }

  .inner {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    max-width: 700px;
    text-align: center;
  }

  .art {
    font-size: 7px;
    line-height: 1.2;
    color: #4a9a4a;
    white-space: pre;
    letter-spacing: 0;
  }

  .message {
    font-size: 15px;
    color: #8ab88a;
    font-style: italic;
    max-width: 500px;
    line-height: 1.6;
    letter-spacing: 0.02em;
  }

  .divider {
    color: #2a4a2a;
    letter-spacing: 0.05em;
    font-size: 12px;
  }

  .sub {
    font-size: 11px;
    color: #4a7a4a;
    letter-spacing: 0.08em;
  }

  .again {
    margin-top: 16px;
    padding: 8px 24px;
    background: transparent;
    border: 1px solid #3a5a3a;
    color: #7ab87a;
    font-family: 'Courier New', Courier, monospace;
    font-size: 11px;
    letter-spacing: 0.15em;
    cursor: pointer;
    transition: background 0.15s, border-color 0.15s;
  }

  .again:hover {
    background: #0d220d;
    border-color: #5a8a5a;
  }
</style>
