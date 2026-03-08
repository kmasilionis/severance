<script>
  import { binProgress, BIN_NAMES, BIN_LABELS } from './stores.js'
</script>

<header>
  <div class="logo">
    <span class="lumon">LUMON INDUSTRIES</span>
    <span class="dept">Macrodata Refinement · MDR-4</span>
  </div>
  <div class="progress-bars">
    {#each $binProgress as p, i}
      <div class="bar-group">
        <span class="bin-code">{BIN_NAMES[i]}</span>
        <div class="bar-track">
          <div class="bar-fill" style="width:{p * 100}%"></div>
        </div>
        <span class="pct">{Math.floor(p * 100)}%</span>
      </div>
    {/each}
  </div>
</header>

<style>
  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 24px;
    border-bottom: 1px solid #2a3a2a;
    background: #070d07;
    flex-shrink: 0;
    gap: 20px;
  }

  .logo {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .lumon {
    font-size: 13px;
    letter-spacing: 0.25em;
    color: #7ab87a;
    font-weight: bold;
  }

  .dept {
    font-size: 10px;
    color: #4a6a4a;
    letter-spacing: 0.1em;
  }

  .progress-bars {
    display: flex;
    gap: 16px;
    align-items: center;
  }

  .bar-group {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .bin-code {
    font-size: 10px;
    color: #7ab87a;
    letter-spacing: 0.1em;
    width: 22px;
  }

  .bar-track {
    width: 80px;
    height: 6px;
    background: #1a2a1a;
    border: 1px solid #2a3a2a;
    border-radius: 1px;
    overflow: hidden;
  }

  .bar-fill {
    height: 100%;
    background: #4a9a4a;
    transition: width 0.4s ease;
  }

  .pct {
    font-size: 10px;
    color: #4a6a4a;
    width: 28px;
  }
</style>
