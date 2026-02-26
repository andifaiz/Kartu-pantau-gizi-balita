import { getBalitaByNamaOrKode } from '@/lib/googlesheet';
import { NextRequest, NextResponse } from 'next/server';
// import { getBalitaByNamaOrKode } from '@/lib/googleSheets';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const nama = searchParams.get('nama') || undefined;
    const tglLahir = searchParams.get('tglLahir') || undefined;
    const kode = searchParams.get('kode') || undefined;

    // Validasi: minimal nama+tglLahir atau kode harus ada
    if ((!nama || !tglLahir) && !kode) {
      return NextResponse.json(
        { message: 'Harus menyertakan nama dan tanggal lahir, atau kode' },
        { status: 400 }
      );
    }

    // Ambil data dari Google Sheets
    const data = await getBalitaByNamaOrKode({ nama, tglLahir, kode });

    if (!data) {
      return NextResponse.json(
        { message: 'Data balita tidak ditemukan' },
        { status: 404 }
      );
    }

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error('Error di API balita:', error);
    return NextResponse.json(
      { message: 'Terjadi kesalahan server', error },
      { status: 500 }
    );
  }
}