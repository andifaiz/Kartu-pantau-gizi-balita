"use client";

import { BalitaData } from "@/lib/googlesheet";
import GrowthChart from "./growth";
import { Card } from "./ui/card";

interface BalitaCardProps {
  data: BalitaData;
}

export default function BalitaCard({ data }: BalitaCardProps) {
  return (
    <Card className="max-w-6xl mx-auto space-y-6 p-4 md:p-6">
      {/* Header */}
      <div className="card flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-800">
            Kartu Pantau Gizi Balita Digital
          </h1>
          <p className="text-sm text-gray-600">
            Pemantauan Pertumbuhan Berbasis Data
          </p>
        </div>
        <button className="btn-primary text-sm">Lihat Data Balita</button>
      </div>

      {/* Profil Balita */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Profil Balita
        </h2>
        <div className="flex items-start gap-6">
          <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center text-4xl flex-shrink-0">
            👶
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
            <div>
              <p className="text-sm text-gray-600">Nama</p>
              <p className="font-semibold text-gray-800">{data.nama}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Umur Sekarang</p>
              <p className="font-semibold text-gray-800">
                {data.umurBlnSekarang} bulan
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">
                Umur Saat Pengukuran Terakhir
              </p>
              <p className="font-semibold text-gray-800">
                {data.umurBlnTerbaru} bulan
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-600">Jenis Kelamin</p>
              <p className="font-semibold text-gray-800">{data.jenisKelamin}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Tanggal Lahir</p>
              <p className="font-semibold text-gray-800">{data.tglLahir}</p>
            </div>
            {data.namaOrtu && (
              <div>
                <p className="text-sm text-gray-600">Nama Orang Tua</p>
                <p className="font-semibold text-gray-800">{data.namaOrtu}</p>
              </div>
            )}
            {data.alamat && (
              <div>
                <p className="text-sm text-gray-600">Alamat</p>
                <p className="font-semibold text-gray-800">{data.alamat}</p>
              </div>
            )}
            {data.puskesmas && (
              <div>
                <p className="text-sm text-gray-600">Puskesmas</p>
                <p className="font-semibold text-gray-800">{data.puskesmas}</p>
              </div>
            )}
            {data.kader && (
              <div>
                <p className="text-sm text-gray-600">Kader Pendamping</p>
                <p className="font-semibold text-gray-800">{data.kader}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Grafik Pertumbuhan */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Grafik Berat Badan
          </h2>
          <GrowthChart pengukuran={data.pengukuran} type="bb" />
        </div>
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Grafik Tinggi Badan
          </h2>
          <GrowthChart pengukuran={data.pengukuran} type="tb" />
        </div>
      </div>

      {/* Tabel Riwayat */}
      <div className="card overflow-x-auto">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Riwayat Pengukuran
        </h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-700">
                Tanggal
              </th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">
                Umur (bln)
              </th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">
                BB (kg)
              </th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">
                TB (cm)
              </th>
            </tr>
          </thead>
          <tbody>
            {data.pengukuran.map((p, idx) => (
              <tr
                key={idx}
                className="border-b border-gray-100 hover:bg-gray-50"
              >
                <td className="py-3 px-4">{p.bulanLabel || p.tanggal}</td>
                <td className="py-3 px-4">{p.umurBln}</td>
                <td className="py-3 px-4">{p.bb.toFixed(1)}</td>
                <td className="py-3 px-4">{p.tb.toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        className={`p-4 md:p-6 border-2 rounded-2xl ${
          data.status.label.toUpperCase().includes("BERESIKO") ||
          data.status.label.toUpperCase().includes("BURUK") ||
          data.status.label.toUpperCase().includes("STUNTING")
            ? "bg-red-50 border-red-200"
            : "bg-green-50 border-green-200"
        }`}
      >
        <div className="flex items-start gap-3">
          <span className="text-2xl">
            {data.status.label.toUpperCase().includes("BERESIKO") ||
            data.status.label.toUpperCase().includes("BURUK") ||
            data.status.label.toUpperCase().includes("STUNTING")
              ? "⚠️"
              : "✅"}
          </span>
          <div className="flex-1">
            <h3
              className={`font-semibold text-lg mb-2 ${
                data.status.label.toUpperCase().includes("BERESIKO") ||
                data.status.label.toUpperCase().includes("BURUK") ||
                data.status.label.toUpperCase().includes("STUNTING")
                  ? "text-red-800"
                  : "text-green-800"
              }`}
            >
              Status Gizi: {data.status.label}
            </h3>
            <p
              className={
                data.status.label.toUpperCase().includes("BERESIKO") ||
                data.status.label.toUpperCase().includes("BURUK") ||
                data.status.label.toUpperCase().includes("STUNTING")
                  ? "text-red-700"
                  : "text-green-700"
              }
            >
              {data.status.keterangan}
            </p>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="card bg-blue-50 border border-blue-200 p-3 rounded-lg">
        <p className="text-sm text-gray-700 text-center">
          <span className="font-semibold">Catatan:</span> Data status gizi dan
          tindak lanjut merupakan hasil pemeriksaan resmi dari tenaga kesehatan
          puskesmas. Untuk konsultasi lebih lanjut, silakan hubungi kader atau
          datang ke posyandu terdekat.
        </p>
      </div>
    </Card>
  );
}
