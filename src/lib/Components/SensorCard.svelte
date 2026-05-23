<script>
  // Menerima input "status" dari luar
  let {
    status = "normal" // opsi: normal, waspada, awas
  } = $props();

  // Konfigurasi desain berdasarkan status
  const configs = {
    normal: { 
      boxClass: 'bg-green-500/10 border-green-500/50', 
      textClass: 'text-green-500', 
      dotClass: 'bg-green-500', 
      label: 'AMAN',
      desc: 'Tidak ada getaran mencurigakan'
    },
    waspada: { 
      boxClass: 'bg-yellow-500/10 border-yellow-500/50', 
      textClass: 'text-yellow-500', 
      dotClass: 'bg-yellow-500', 
      label: 'WASPADA',
      desc: 'Terdeteksi getaran menengah'
    },
    awas: { 
      boxClass: 'bg-red-500/10 border-red-500/50', 
      textClass: 'text-red-500', 
      dotClass: 'bg-red-500 animate-pulse', 
      label: 'BAHAYA',
      desc: 'Getaran kuat terdeteksi!'
    }
  };

  // Akan otomatis berganti tema jika props status diubah
  let statusConfig = $derived(configs[status] || configs.normal);
</script>

<div class="bg-gray-800 rounded-xl p-8 border border-gray-700 shadow-lg h-full flex flex-col items-center justify-center text-center transition-colors">
  <div class="w-20 h-20 rounded-full border-4 flex items-center justify-center mb-5 transition-colors duration-300 {statusConfig.boxClass}">
    <div class="w-8 h-8 rounded-full shadow-[0_0_15px_rgba(0,0,0,0.5)] {statusConfig.dotClass}"></div>
  </div>
  
  <h3 class="text-gray-400 text-sm font-semibold uppercase tracking-widest mb-2">
    Status Pendeteksi
  </h3>
  
  <p class="text-4xl font-black tracking-tight {statusConfig.textClass}">
    {statusConfig.label}
  </p>
  
  <p class="text-sm text-gray-500 mt-3">
    {statusConfig.desc}
  </p>
</div>