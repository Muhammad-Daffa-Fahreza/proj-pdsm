// In-memory storage untuk data gempa terakhir
let lastGempaData = {
  status: null,
  waktu: null,
  timestamp: null,
  receivedAt: null
};

/** @type {import('./$types').RequestHandler} */
export async function POST({ request }) {
  try {
    // Cek Content-Length
    const contentLength = request.headers.get('content-length');
    console.log('[DEBUG] Content-Length:', contentLength);
    console.log('[DEBUG] Content-Type:', request.headers.get('content-type'));

    // Parse JSON body dari request
    const text = await request.text();
    console.log('[DEBUG] Raw body:', text);
    
    if (!text || text.trim() === '') {
      return new Response(
        JSON.stringify({
          success: false,
          message: 'Body kosong. Kirim JSON: {"status":"GEMPA","waktu":"YYYY-MM-DD HH:MM:SS"}'
        }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }

    const data = JSON.parse(text);
    console.log('[+] JSON berhasil di-parse:', data);
    
    // Validasi data yang diterima
    if (!data.status || !data.waktu) {
      return new Response(
        JSON.stringify({
          success: false,
          message: 'Data tidak valid. Diperlukan: status dan waktu',
          received: data
        }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }
    

    const receivedTime = new Date().toISOString();
    
    console.log('[+] Data Gempa diterima:', data);
    console.log('    Status:', data.status);
    console.log('    Waktu:', data.waktu);
    console.log('    Server received at:', receivedTime);

    // Simpan data gempa terakhir ke memory
    lastGempaData = {
      status: data.status,
      waktu: data.waktu,
      timestamp: data.waktu,
      receivedAt: receivedTime
    };


    
    // Respon sukses ke Arduino
    return new Response(
      JSON.stringify({
        success: true,
        message: 'Data berhasil diterima oleh server',
        received: lastGempaData
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  } catch (error) {
    console.error('[-] Error memproses request:', error.message);
    console.error('[-] Stack:', error.stack);

    return new Response(
      JSON.stringify({
        success: false,
        message: 'Terjadi kesalahan server - JSON parsing error',
        error: error.message,
        hint: 'Pastikan kirim Content-Type: application/json dan body adalah valid JSON'
      }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
}

/** Endpoint GET untuk testing dan ambil data gempa terakhir */
export async function GET() {
  // Jika ada data gempa, return status "awas", sebaliknya "normal"
  let statusResponse = 'normal';
  
  if (lastGempaData.status === 'GEMPA') {
    // Hanya tampilkan as "awas" jika gempa terdeteksi dalam 15 detik terakhir
    const now = new Date();
    const receivedTime = lastGempaData.receivedAt ? new Date(lastGempaData.receivedAt) : null;
    
    if (receivedTime && (now - receivedTime) < 15000) {
      statusResponse = 'awas';
    }
  }

  // console.log("bisa");

  return new Response(
    JSON.stringify({
      message: 'API Gempa Server aktif',
      currentStatus: statusResponse,
      lastGempa: lastGempaData,
      endpoint: '/api/gempa',
      method: 'POST',
      expectedFormat: {
        status: 'GEMPA',
        waktu: 'YYYY-MM-DD HH:MM:SS'
      }
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    }
  );
}
