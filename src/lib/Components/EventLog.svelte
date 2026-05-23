<script>
  let { events } = $props();
</script>

<section class="md:w-2/3">
  <h2 class="text-xl font-semibold mb-5 flex items-center text-white">
    <span class="w-8 h-8 bg-orange-500/20 text-orange-400 rounded-lg flex items-center justify-center mr-3">📋</span>
    Log Perekaman
  </h2>
  
  <div class="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden shadow-lg">
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="bg-gray-900/50 text-gray-400 text-sm uppercase tracking-wider">
            <th class="p-4 font-medium w-1/4 whitespace-nowrap">Waktu (WIB)</th>
            <th class="p-4 font-medium w-1/4">Kategori</th>
            <th class="p-4 font-medium w-1/2">Keterangan</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-700/50">
          {#each events as event (event.id)}
            <tr class="hover:bg-gray-700/20 transition-colors">
              <td class="p-4 text-gray-300 font-mono text-sm whitespace-nowrap">{event.time}</td>
              <td class="p-4">
                {#if event.type === 'awas'}
                  <span class="px-2.5 py-1 rounded-md font-bold text-xs bg-red-500/20 text-red-400">BAHAYA</span>
                {:else if event.type === 'waspada'}
                  <span class="px-2.5 py-1 rounded-md font-bold text-xs bg-yellow-500/20 text-yellow-400">WASPADA</span>
                {:else if event.type === 'normal'}
                  <span class="px-2.5 py-1 rounded-md font-bold text-xs bg-green-500/20 text-green-400">NORMAL</span>
                {:else}
                  <span class="px-2.5 py-1 rounded-md font-bold text-xs bg-gray-600/50 text-gray-400">INFO</span>
                {/if}
              </td>
              <td class="p-4 text-gray-300 text-sm">{event.info}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>
</section>