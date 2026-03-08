<script>
  import { onMount } from 'svelte'
  import { phase, allComplete, wellnessMessage } from './stores.js'
  import Grid from './Grid.svelte'
  import Bins from './Bins.svelte'
  import Header from './Header.svelte'
  import WellnessScreen from './WellnessScreen.svelte'

  const WELLNESS_MESSAGES = [
    "You are doing great work. Your efforts are seen and appreciated.",
    "The numbers have been refined. Peace awaits the diligent worker.",
    "Today's quota has been met. You may now enjoy a treat.",
    "Refinement complete. You are a valued member of the Lumon family.",
    "Your severed self thanks you for your continued excellence.",
  ]

  let isComplete = false

  allComplete.subscribe(val => {
    if (val && !isComplete) {
      isComplete = true
      const msg = WELLNESS_MESSAGES[Math.floor(Math.random() * WELLNESS_MESSAGES.length)]
      wellnessMessage.set(msg)
      setTimeout(() => phase.set('wellness'), 600)
    }
  })
</script>

<main>
  {#if $phase === 'work'}
    <Header />
    <div class="workspace">
      <Grid />
      <Bins />
    </div>
  {:else}
    <WellnessScreen />
  {/if}
</main>

<style>
  :global(*) {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  :global(body) {
    background: #0a0a0f;
    color: #c8d4c8;
    font-family: 'Courier New', Courier, monospace;
    min-height: 100vh;
    overflow: hidden;
  }

  main {
    display: flex;
    flex-direction: column;
    height: 100vh;
    width: 100vw;
  }

  .workspace {
    display: flex;
    flex: 1;
    overflow: hidden;
  }
</style>
