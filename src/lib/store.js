import { writable } from 'svelte/store';

// Store untuk data gempa terakhir
export const gempaDashboard = writable({
  status: 'normal', // normal, awas, normal (kembali normal setelah x detik)
  lastGempaTime: null,
  lastGempaRaw: null,
});

// Reset status normal setelah 10 detik gempa terdeteksi
function resetStatusNormal(delayMs = 10000) {
  setTimeout(() => {
    gempaDashboard.update((data) => ({
      ...data,
      status: 'normal',
    }));
  }, delayMs);
}

export function setGempaDetected(waktu) {
  gempaDashboard.set({
    status: 'awas',
    lastGempaTime: waktu,
    lastGempaRaw: new Date().toISOString(),
  });
  
  // Auto reset ke normal setelah 10 detik
  resetStatusNormal(10000);
}
