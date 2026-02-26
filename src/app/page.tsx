"use client";

import { useState } from "react";
import BalitaCard from "./components/balita";
import { BalitaData } from "@/lib/googlesheet";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Card } from "./components/ui/card";
import { Text } from "./components/ui/typography";
import { Alert } from "./components/ui/alert";
// import { Button } from "@/components/ui/Button";
// import { Input } from "@/components/ui/Input";
// import { Card } from "@/components/ui/Card";
// import { h3, Text } from "@/components/ui/Typography";
// import { Alert } from "@/components/ui/alert";

export default function HomePage() {
  const [nama, setNama] = useState("");
  const [tglLahir, setTglLahir] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<BalitaData | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!nama.trim() || !tglLahir.trim()) {
      setError("Nama dan Tanggal Lahir tidak boleh kosong");
      return;
    }

    setLoading(true);
    setError(null);
    setData(null);

    try {
      const response = await fetch(
        `/api/balita?nama=${encodeURIComponent(
          nama
        )}&tglLahir=${encodeURIComponent(tglLahir)}`
      );
      const result = await response.json();

      if (!response.ok) {
        setError(result.message || "Terjadi kesalahan");
        return;
      }

      setData(result);
    } catch (err) {
      setError("Gagal menghubungi server. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-brand-50 flex flex-col">
      <div className="max-w-4xl mx-auto w-full px-4 py-6 md:py-10 space-y-6 md:space-y-8">
        {/* Hero Section */}
        <section className="text-center">
          <h1 className="text-3xl md:text-4xl font-bold">
            Kartu Pantau Gizi Balita Digital
          </h1>
          <Text variant="muted" className="mt-2">
            Pemantauan Pertumbuhan Berbasis Data Posyandu Kelurahan Bukit Harapan
          </Text>

          <Button
            onClick={() =>
              document
                .getElementById("form-cek")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="mt-4"
          >
            Lihat Data Balita
          </Button>
        </section>

        {/* Form Cek */}
        <Card id="form-cek" className="p-4 md:p-6">
          <h2 className="mb-2 font-bold">Cek Pertumbuhan Balita</h2>
          <Text variant="muted" className="mb-6">
            Masukkan nama lengkap dan tanggal lahir balita untuk melihat data
            pertumbuhan dan riwayat pengukuran.
          </Text>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              id="nama"
              label="Nama Lengkap Balita"
              type="text"
              value={nama}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setNama(e.target.value);
                setError(null);
              }}
              placeholder="Contoh: NURUL NAWANUG "
              disabled={loading}
              className="uppercase"
            />

            <Input
              id="tglLahir"
              label="Tanggal Lahir"
              type="date"
              value={tglLahir}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setTglLahir(e.target.value);
                setError(null);
              }}
              disabled={loading}
              max={new Date().toISOString().split("T")[0]}
              helperText="Pilih tanggal lahir balita menggunakan kalender"
            />

            {error && <Alert variant="danger">{error}</Alert>}

            <Button
              type="submit"
              disabled={loading}
              className="w-full md:w-auto"
            >
              {loading ? "Memuat..." : "Cari"}
            </Button>
          </form>
        </Card>

        {/* Hasil Pencarian */}
        {data && (
          <div className="animate-fadeIn">
            <BalitaCard data={data} />
          </div>
        )}

        {/* Info Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="#form-cek"
            className="bg-white rounded-xl shadow-soft p-4 hover:shadow-lg transition-shadow text-center group"
          >
            <div className="text-4xl mb-2">📈</div>
            <h3 className="mb-1 group-hover:text-brand-500 transition-colors text-sm font-bold">
              Cek Pertumbuhan Balita
            </h3>
            <Text variant="small">Lihat grafik dan riwayat pengukuran</Text>
          </a>

          <button className="bg-white rounded-xl shadow-soft p-4 hover:shadow-lg transition-shadow text-center group">
            <div className="text-4xl mb-2">ℹ️</div>
            <h3 className="mb-1 group-hover:text-brand-500 transition-colors text-sm md:text-base">
              Tentang Program
            </h3>
            <Text variant="small">Informasi program kesehatan balita</Text>
          </button>

          <button className="bg-white rounded-xl shadow-soft p-4 hover:shadow-lg transition-shadow text-center group">
            <div className="text-4xl mb-2">📖</div>
            <h3 className="mb-1 group-hover:text-brand-500 transition-colors text-sm md:text-base">
              Panduan Penggunaan
            </h3>
            <Text variant="small">Cara menggunakan aplikasi ini</Text>
          </button>
        </section>
      </div>
    </main>
  );
}
