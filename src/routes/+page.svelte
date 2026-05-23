<script>
  import Header from '$lib/Components/Header.svelte';
  import StatusPanel from '$lib/Components/StatusPanel.svelte';
  import EventLog from '$lib/Components/EventLog.svelte';

  let sensor = $state({ status: 'normal' });
  let lastGempaTime = $state(null);
  let isLoading = $state(false);
  
  let recentEvents = $state([
    { id: 1, time: '17:15:22', type: 'waspada', info: 'Terdeteksi getaran sekunder selama 5 detik' },
    { id: 2, time: '14:20:11', type: 'normal', info: 'Getaran sangat minor (noise kendaraan)' },
    { id: 3, time: '09:05:30', type: 'info', info: 'Pengecekan dan kalibrasi rutin sistem' },
  ]);

  // Fetch data gempa dari server setiap 2 detik
  function fetchGempaStatus() {
    fetch('/api/gempa')
      .then((res) => res.json())
      .then((data) => {
        // Update status dari server
        sensor.status = data.currentStatus;
        
        // Update waktu gempa terakhir
        if (data.lastGempa?.waktu) {
          lastGempaTime = data.lastGempa.waktu;
          
          // Jika status awas, tambahkan event log
          if (data.currentStatus === 'awas') {
            const newEvent = {
              id: recentEvents.length + 1,
              time: new Date().toLocaleTimeString('id-ID'),
              type: 'bahaya',
              info: `Gempa terdeteksi - ${data.lastGempa.waktu}`
            };
            recentEvents.unshift(newEvent);
            
            // Batasi event log ke 10 item
            if (recentEvents.length > 10) {
              recentEvents = recentEvents.slice(0, 10);
            }
          }
        }
      })
      .catch((error) => console.error('[-] Error fetch status:', error));
  }

  // Setup interval untuk polling setiap 2 detik
  $effect(() => {
    const interval = setInterval(fetchGempaStatus, 2000);
    
    // Fetch pertama kali langsung
    fetchGempaStatus();
    
    return () => clearInterval(interval);
  });
</script>

<main class="min-h-screen bg-gray-900 text-gray-100 p-6 md:p-10 font-sans">
  <div class="max-w-5xl mx-auto">
    <Header lastGempa={lastGempaTime} />

    <div class="flex flex-col md:flex-row gap-8">
      <!-- Panel Status (Kiri) -->
      <StatusPanel status={sensor.status} />

      <!-- Panel Log (Kanan) -->
      <EventLog events={recentEvents} />
    </div>
  </div>
</main>