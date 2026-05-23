<script>
  let currentTime = $state(new Date());

  // $effect menggantikan onMount di Svelte 5 untuk side-effects (seperti timer)
  $effect(() => {
    const interval = setInterval(() => {
      currentTime = new Date();
    }, 1000);

    return () => clearInterval(interval); // Cleanup saat komponen dihancurkan
  });

  // Memformat waktu sesuai lokal Indonesia (WIB)
  let formattedTime = $derived(currentTime.toLocaleString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  }));
</script>

<div class="flex items-center space-x-2 bg-gray-800 px-4 py-2 rounded-lg border border-gray-700 shadow-sm">
  <div class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
  <span class="text-sm font-mono text-green-400">
    {formattedTime} WIB
  </span>
</div>