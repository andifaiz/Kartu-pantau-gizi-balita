import { google } from 'googleapis';

// Tipe data
export interface Pengukuran {
  tanggal: string;
  bulanLabel: string;
  umurBln: number;
  bb: number;
  tb: number;
}

export interface BalitaData {
  id: string;
  nik?: string;
  kodeQr?: string;
  nama: string;
  tglLahir: string;
  umurBlnTerbaru: number; // Umur saat pengukuran terakhir
  umurBlnSekarang: number; // Umur hari ini
  jenisKelamin: string;
  namaOrtu?: string;
  alamat?: string;
  puskesmas?: string;
  kader?: string;
  pengukuran: Pengukuran[];
  status: {
    label: string;
    keterangan: string;
  };
}

// Autentikasi Google Sheets
function getAuthClient() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  let privateKey = process.env.GOOGLE_SERVICE_ACCOUNT_KEY;

  if (!email || !privateKey) {
    throw new Error('Kredensial service account tidak lengkap');
  }

  // Jika private key dalam format base64, decode dulu
  if (!privateKey.includes('-----BEGIN PRIVATE KEY-----')) {
    try {
      privateKey = Buffer.from(privateKey, 'base64').toString('utf-8');
    } catch (e) {
      console.error('Error decoding base64 private key:', e);
    }
  }

  // Replace escaped newlines jika ada
  privateKey = privateKey.replace(/\\n/g, '\n');

  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: email,
      private_key: privateKey,
    },
    scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
  });

  return auth;
}

// Fetch semua baris dari Google Sheets
async function fetchAllRows(): Promise<string[][]> {
  const auth = getAuthClient();
  const sheets = google.sheets({ version: 'v4', auth });

  const spreadsheetId = process.env.GOOGLE_SHEET_ID;
  const range = process.env.GOOGLE_SHEET_RANGE || 'Sheet1!A2:N1000';

  if (!spreadsheetId) {
    throw new Error('GOOGLE_SHEET_ID tidak ditemukan');
  }

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range,
  });

  return response.data.values || [];
}

// Format bulan untuk label
export function buildMonthLabel(rawDate: string): string {
  if (!rawDate) return '';

  // Format DD/MM/YYYY (format Indonesia)
  const ddmmyyyyMatch = rawDate.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (ddmmyyyyMatch) {
    const day = ddmmyyyyMatch[1];
    const month = parseInt(ddmmyyyyMatch[2]);
    const year = ddmmyyyyMatch[3];
    const monthNames = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    return `${day} ${monthNames[month - 1]} ${year}`;
  }

  // Format MM/YYYY
  const mmyyyyMatch = rawDate.match(/^(\d{1,2})\/(\d{4})$/);
  if (mmyyyyMatch) {
    const month = parseInt(mmyyyyMatch[1]);
    const year = mmyyyyMatch[2];
    const monthNames = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    return `${monthNames[month - 1]} ${year}`;
  }

  // Coba parse sebagai Date (format lain seperti "12 November 2024")
  try {
    const date = new Date(rawDate);
    if (!isNaN(date.getTime())) {
      return date.toLocaleDateString('id-ID', { 
        day: 'numeric',
        month: 'long', 
        year: 'numeric' 
      });
    }
  } catch (e) {
    // Ignore
  }

  return rawDate;
}

// Ambil status dan tindak lanjut dari data puskesmas
function getStatusDanTindakLanjut(
  statusGizi?: string, 
  tindakLanjut?: string
): { label: string; keterangan: string } {
  // Gunakan data langsung dari puskesmas tanpa modifikasi
  const label = statusGizi && statusGizi.trim() !== '' && statusGizi.trim() !== '-' 
    ? statusGizi.trim() 
    : 'Belum Ada Data';
  
  const keterangan = tindakLanjut && tindakLanjut.trim() !== '' && tindakLanjut.trim() !== '-'
    ? tindakLanjut.trim()
    : 'Silakan konsultasi dengan petugas puskesmas untuk informasi lebih lanjut.';

  return { label, keterangan };
}

// Hitung umur dalam bulan dari tanggal lahir ke tanggal pengukuran
function hitungUmurBulan(tglLahir: string, tglPengukuran: string): number {
  try {
    // Normalisasi kedua tanggal
    const normalizedLahir = normalizeDateString(tglLahir);
    const normalizedPengukuran = normalizeDateString(tglPengukuran);
    
    // Parse ke Date object
    const dateLahir = new Date(normalizedLahir);
    const datePengukuran = new Date(normalizedPengukuran);
    
    // Validasi
    if (isNaN(dateLahir.getTime()) || isNaN(datePengukuran.getTime())) {
      return 0;
    }
    
    // Hitung selisih tahun dan bulan
    let yearDiff = datePengukuran.getFullYear() - dateLahir.getFullYear();
    let monthDiff = datePengukuran.getMonth() - dateLahir.getMonth();
    
    // Jika hari pengukuran lebih kecil dari hari lahir, kurangi 1 bulan
    if (datePengukuran.getDate() < dateLahir.getDate()) {
      monthDiff--;
    }
    
    // Hitung total bulan
    const totalBulan = yearDiff * 12 + monthDiff;
    
    // Pastikan tidak negatif
    return Math.max(0, totalBulan);
  } catch (e) {
    console.error('Error hitungUmurBulan:', e);
    return 0;
  }
}

// Fungsi untuk normalisasi tanggal agar bisa dibandingkan
function normalizeDateString(dateStr: string): string {
  if (!dateStr) return '';
  
  const cleaned = dateStr.trim();
  
  // Coba parse berbagai format
  // Format 1: DD/MM/YYYY
  const ddmmyyyyMatch = cleaned.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (ddmmyyyyMatch) {
    const day = ddmmyyyyMatch[1].padStart(2, '0');
    const month = ddmmyyyyMatch[2].padStart(2, '0');
    const year = ddmmyyyyMatch[3];
    return `${year}-${month}-${day}`; // Format ISO
  }
  
  // Format 2: "12 November 2024" atau "12 Nov 2024" atau "5 October 2025"
  const monthNames: { [key: string]: string } = {
    'januari': '01', 'jan': '01', 'january': '01',
    'februari': '02', 'feb': '02', 'february': '02',
    'maret': '03', 'mar': '03', 'march': '03',
    'april': '04', 'apr': '04',
    'mei': '05', 'may': '05',
    'juni': '06', 'jun': '06', 'june': '06',
    'juli': '07', 'jul': '07', 'july': '07',
    'agustus': '08', 'agu': '08', 'august': '08', 'aug': '08',
    'september': '09', 'sep': '09',
    'oktober': '10', 'okt': '10', 'october': '10', 'oct': '10',
    'november': '11', 'nov': '11',
    'desember': '12', 'des': '12', 'december': '12', 'dec': '12'
  };
  
  const textDateMatch = cleaned.match(/^(\d{1,2})\s+([a-zA-Z]+)\s+(\d{4})$/);
  if (textDateMatch) {
    const day = textDateMatch[1].padStart(2, '0');
    const monthText = textDateMatch[2].toLowerCase();
    const year = textDateMatch[3];
    const month = monthNames[monthText];
    if (month) {
      return `${year}-${month}-${day}`;
    }
  }
  
  // Format 3: YYYY-MM-DD (ISO)
  const isoMatch = cleaned.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (isoMatch) {
    const year = isoMatch[1];
    const month = isoMatch[2].padStart(2, '0');
    const day = isoMatch[3].padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
  
  // Kembalikan string asli jika tidak bisa dinormalisasi
  return cleaned.toLowerCase();
}

// Fungsi utama: ambil data balita berdasarkan Nama dan Tanggal Lahir atau Kode QR
export async function getBalitaByNamaOrKode(params: {
  nama?: string;
  tglLahir?: string;
  kode?: string;
}): Promise<BalitaData | null> {
  const { nama, tglLahir, kode } = params;

  const rows = await fetchAllRows();

  // STRUKTUR KOLOM TERBARU:
  // [0] TANGGAL PENGUKURAN
  // [1] NIK
  // [2] NAMA BALITA
  // [3] TANGGAL LAHIR
  // [4] UMUR(BULAN)
  // [5] JENIS KELAMIN
  // [6] NAMA ORANG TUA
  // [7] ALAMAT / RT
  // [8] PUSKESMAS
  // [9] KADER PENDAMPING
  // [10] BB (Berat Badan)
  // [11] TB (Tinggi Badan)
  // [12] STATUS GIZI
  // [13] TINDAK LANJUT

  // Normalisasi tanggal input untuk matching
  const normalizedInputDate = tglLahir ? normalizeDateString(tglLahir) : '';

  // Filter baris yang cocok
  const matchingRows = rows.filter((row) => {
    const rowNama = row[2]?.trim().toUpperCase(); // Kolom C: NAMA BALITA
    const rowTglLahir = row[3]?.trim(); // Kolom D: TANGGAL LAHIR

    // Pencarian dengan Nama + Tanggal Lahir
    if (nama && tglLahir) {
      const namaMatch = rowNama === nama.trim().toUpperCase();
      
      // Normalisasi tanggal dari spreadsheet
      const normalizedRowDate = normalizeDateString(rowTglLahir);
      const tglLahirMatch = normalizedRowDate === normalizedInputDate;
      
      return namaMatch && tglLahirMatch;
    }

    // Pencarian dengan Kode QR (gunakan nama)
    if (kode && rowNama === kode.trim().toUpperCase()) {
      return true;
    }

    return false;
  });

  if (matchingRows.length === 0) {
    return null;
  }

  // Ambil baris pertama sebagai sumber identitas
  const firstRow = matchingRows[0];
  const tglLahirBalita = firstRow[3] || ''; // Tanggal lahir untuk hitung umur

  // Map setiap baris menjadi Pengukuran
  const pengukuran: Pengukuran[] = matchingRows
    .map((row) => {
      const tglPengukuran = row[0] || ''; // Kolom A: TANGGAL PENGUKURAN
      
      // Hitung umur dari tanggal lahir dan tanggal pengukuran (OVERRIDE kolom UMUR)
      const umurBln = hitungUmurBulan(tglLahirBalita, tglPengukuran);
      
      const bb = parseFloat(row[10]) || 0; // Kolom K: BB
      const tb = parseFloat(row[11]) || 0; // Kolom L: TB

      return {
        tanggal: tglPengukuran,
        bulanLabel: buildMonthLabel(tglPengukuran),
        umurBln,
        bb,
        tb,
      };
    })
    .filter((p) => p.bb > 0 || p.tb > 0) // Filter data valid
    .sort((a, b) => a.umurBln - b.umurBln); // Sort ascending

  const umurBlnTerbaru = pengukuran.length > 0 
    ? pengukuran[pengukuran.length - 1].umurBln 
    : hitungUmurBulan(tglLahirBalita, new Date().toISOString());

  // Hitung umur sekarang (hari ini)
  const umurBlnSekarang = hitungUmurBulan(tglLahirBalita, new Date().toISOString());

  // PENTING: Ambil status gizi dan tindak lanjut dari ROW TERAKHIR (data terbaru)
  // Cari row dengan tanggal pengukuran terbaru
  let latestRow = firstRow;
  let latestDate = new Date(normalizeDateString(firstRow[0] || ''));
  
  for (const row of matchingRows) {
    const rowDate = new Date(normalizeDateString(row[0] || ''));
    if (rowDate > latestDate && !isNaN(rowDate.getTime())) {
      latestDate = rowDate;
      latestRow = row;
    }
  }

  const statusGizi = latestRow[12] || ''; // Dari row terakhir
  const tindakLanjut = latestRow[13] || ''; // Dari row terakhir

  const balitaData: BalitaData = {
    id: firstRow[1] || '', // NIK sebagai ID
    nik: firstRow[1] || undefined, // Kolom B: NIK
    kodeQr: firstRow[2] || undefined, // Kolom C: NAMA sebagai kode QR
    nama: firstRow[2] || '', // Kolom C: NAMA BALITA
    tglLahir: firstRow[3] || '', // Kolom D: TANGGAL LAHIR
    umurBlnTerbaru, // Umur saat pengukuran terakhir
    umurBlnSekarang, // Umur hari ini
    jenisKelamin: firstRow[5] || '', // Kolom F: JENIS KELAMIN
    namaOrtu: firstRow[6] || undefined, // Kolom G: NAMA ORANG TUA
    alamat: firstRow[7] || undefined, // Kolom H: ALAMAT / RT
    puskesmas: firstRow[8] || undefined, // Kolom I: PUSKESMAS
    kader: firstRow[9] || undefined, // Kolom J: KADER PENDAMPING
    pengukuran,
    status: getStatusDanTindakLanjut(statusGizi, tindakLanjut),
  };

  return balitaData;
}