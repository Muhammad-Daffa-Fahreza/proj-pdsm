<script>
  import Timestamp from './Timestamp.svelte';
  let { lastGempa } = $props();
</script>

<header class="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 border-b border-gray-800 pb-6 gap-4">
  <div>
    <h1 class="text-3xl font-bold text-white tracking-tight">
      Seismo<span class="text-red-500">Watch</span>
    </h1>
    <p class="text-gray-400 text-sm mt-1">
      Dashboard Monitoring Alat Pendeteksi Gempa
    </p>
    {#if lastGempa}
      <p class="text-red-400 text-sm mt-2 font-semibold">
        🚨 Gempa terakhir: {lastGempa}
      </p>
    {/if}
  </div>
  
  <div class="w-full md:w-auto">
    <Timestamp />
  </div>
</header>