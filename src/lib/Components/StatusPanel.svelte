<script>
  import SensorCard from './SensorCard.svelte';
  let { status } = $props();
</script>

<section class="md:w-1/3">
  <h2 class="text-xl font-semibold mb-5 flex items-center text-white">
    <span class="w-8 h-8 bg-blue-500/20 text-blue-400 rounded-lg flex items-center justify-center mr-3">📡</span>
    Kondisi Saat Ini
  </h2>
  
  <SensorCard status={status} />
</section>