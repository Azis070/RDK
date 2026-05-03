/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Users, 
  Home, 
  MapPin, 
  Info,
  TrendingUp,
  Briefcase,
  GraduationCap,
  Calendar
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Mock Data for Desa Ladang Peris
const POPULATION_DATA = {
  total: 4287,
  households: 1142,
  male: 2189,
  female: 2098,
  growthRate: "+1.2%",
  area: "24.5 km²",
};

const AGE_DISTRIBUTION = [
  { name: '0-5', value: 320 },
  { name: '6-12', value: 450 },
  { name: '13-18', value: 480 },
  { name: '19-35', value: 1250 },
  { name: '36-50', value: 980 },
  { name: '51-65', value: 520 },
  { name: '65+', value: 287 },
];

const OCCUPATION_DATA = [
  { name: 'Petani/Kebun', value: 1850 },
  { name: 'Buruh Tani', value: 820 },
  { name: 'Pedagang', value: 340 },
  { name: 'PNS/POLRI/TNI', value: 120 },
  { name: 'Lainnya', value: 1157 },
];

const COLORS = ['#2D5A27', '#4A7C44', '#6B9E60', '#8DBF7F', '#B0E09E'];

export default function App() {
  return (
    <div className="min-h-screen swiss-grid pb-20">
      {/* Header */}
      <header className="border-b border-black">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-village-primary flex items-center justify-center text-white font-bold text-xl">
              LP
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight uppercase">Desa Ladang Peris</h1>
              <p className="text-[10px] font-mono opacity-60 uppercase tracking-[0.2em]">Rumah Data Kependudukan</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-8">
            <a href="#" className="col-header opacity-100 font-bold border-b border-black">Overview</a>
            <a href="#" className="col-header hover:opacity-100 transition-opacity">Demografi</a>
            <a href="#" className="col-header hover:opacity-100 transition-opacity">Ekonomi</a>
            <a href="#" className="col-header hover:opacity-100 transition-opacity">Tentang</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[400px] overflow-hidden border-b border-black">
        <div className="absolute inset-0 bg-village-primary overflow-hidden">
          {/* Fallback pattern if image fails */}
          <div className="absolute inset-0 opacity-20">
            <div className="grid grid-cols-12 h-full">
              {Array.from({ length: 48 }).map((_, i) => (
                <div key={i} className="border-r border-b border-white h-20" />
              ))}
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 h-full flex flex-col justify-end pb-12 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="meta-label text-xs tracking-[0.3em] uppercase opacity-80 mb-2 block">Profil Desa Digital</span>
            <h2 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.85] mb-6">
              DI SINI DATA<br />MENJADI HARAPAN
            </h2>
            <p className="max-w-xl text-lg font-light opacity-90 italic font-serif">
              "Transparansi data untuk pembangunan yang merata dan berkelanjutan di Desa Ladang Peris."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Grid */}
      <main className="max-w-7xl mx-auto px-6 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-black border border-black overflow-hidden mb-12">
          <StatBox icon={<Users className="w-5 h-5" />} label="Total Penduduk" value={POPULATION_DATA.total} trend={POPULATION_DATA.growthRate} />
          <StatBox icon={<Home className="w-5 h-5" />} label="Total KK" value={POPULATION_DATA.households} />
          <StatBox icon={<TrendingUp className="w-5 h-5" />} label="Rasio Jenis Kelamin" value="104.3" sub="L:P" />
          <StatBox icon={<MapPin className="w-5 h-5" />} label="Luas Wilayah" value={POPULATION_DATA.area} />
        </div>

        {/* Charts & Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Visualizations */}
          <div className="lg:col-span-8 space-y-12">
            <div>
              <div className="flex items-center justify-between mb-8 pb-2 border-b border-black">
                <h3 className="text-2xl font-bold tracking-tight uppercase flex items-center gap-3">
                  <TrendingUp className="w-6 h-6" />
                  Struktur Usia
                </h3>
                <span className="col-header">Sensus Terakhir: 2024</span>
              </div>
              <div className="h-[350px] w-full bg-white border border-black p-6">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={AGE_DISTRIBUTION}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E3E0" />
                    <XAxis dataKey="name" tick={{ fontSize: 10, fontFamily: 'monospace' }} />
                    <YAxis tick={{ fontSize: 10, fontFamily: 'monospace' }} />
                    <Tooltip 
                      cursor={{ fill: '#F8F9FA' }}
                      contentStyle={{ border: '1px solid black', borderRadius: 0, fontFamily: 'monospace' }}
                    />
                    <Bar dataKey="value" fill="#2D5A27" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-md font-bold tracking-tight uppercase mb-6 border-b border-black pb-1">Mata Pencaharian</h3>
                <div className="h-[250px] w-full border border-black p-4 bg-white">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={OCCUPATION_DATA}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {OCCUPATION_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div>
                <h4 className="text-[11px] font-mono uppercase opacity-50 mb-4 tracking-widest">Detail Pekerjaan</h4>
                <div className="space-y-2">
                  {OCCUPATION_DATA.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center py-2 border-b border-black/10 text-sm">
                      <span className="font-medium">{item.name}</span>
                      <span className="data-value">{item.value} Jiwa</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Detailed Data Table Section */}
            <div className="mt-16">
              <div className="flex items-center justify-between mb-8 pb-2 border-b border-black">
                <h3 className="text-xl font-bold tracking-tight uppercase flex items-center gap-3">
                  <Info className="w-5 h-5" />
                  Rincian Indikator Sosial
                </h3>
              </div>
              <div className="border border-black bg-white overflow-hidden">
                <DataRow label="Tingkat Melek Huruf" value="94.2%" detail="+2.1% dari 2023" />
                <DataRow label="Kepemilikan JKN/BPJS" value="88.5%" detail="Target 100% di 2025" />
                <DataRow label="Akses Air Bersih" value="76.0%" detail="Sumur Gali & PAMSIMAS" />
                <DataRow label="Rumah Layak Huni" value="82.4%" detail="64 Rumah butuh renovasi" />
                <DataRow label="Tingkat Pengangguran" value="4.8%" detail="Mayoritas Usia Muda" />
              </div>
            </div>
          </div>

          {/* Right Column: Information Sidebar */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="p-8 bg-village-secondary border border-black group">
              <h4 className="text-xl font-bold uppercase mb-4 tracking-tight flex items-center gap-2">
                Visi Desa
                <span className="w-2 h-2 bg-black rounded-full animate-pulse group-hover:bg-white" />
              </h4>
              <p className="font-serif italic text-lg leading-relaxed mb-6">
                "Mewujudkan Desa Ladang Peris yang Mandiri, Sejahtera, dan Berbasis Data Menuju Masyarakat Unggul."
              </p>
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 flex-shrink-0 bg-black text-white flex items-center justify-center font-mono text-xs">01</div>
                  <p className="text-sm">Peningkatan kualitas SDM melalui pendidikan dan kesehatan.</p>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 flex-shrink-0 bg-black text-white flex items-center justify-center font-mono text-xs">02</div>
                  <p className="text-sm">Pemanfaatan data untuk pelayanan administrasi publik yang cepat.</p>
                </div>
              </div>
            </div>

            <div className="p-6 border border-black bg-white">
              <h4 className="meta-label mb-4 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                AI Analisis Data
              </h4>
              <div className="bg-bg-base p-4 border border-black/10 text-sm font-serif italic leading-relaxed">
                "Berdasarkan struktur usia, Desa Ladang Peris memiliki bonus demografi yang besar dengan 29% penduduk di rentang usia 19-35 tahun. Program pelatihan kejuruan pertanian modern disarankan untuk mengoptimalkan sektor perkebunan utama."
              </div>
              <p className="text-[9px] font-mono mt-2 opacity-40 uppercase tracking-tighter">Generated by Gemini Pro Vision v1.0</p>
            </div>

            <div className="p-6 border border-black bg-white">
              <h4 className="meta-label mb-4">Informasi Kontak</h4>
              <div className="space-y-4 text-sm font-mono tracking-tight">
                <p>KANTOR DESA LADANG PERIS</p>
                <p>Kec. Bajubang, Kab. Batanghari</p>
                <p>Provinsi Jambi - 36611</p>
                <div className="pt-4 flex gap-4">
                   <a href="#" className="underline">Email</a>
                   <a href="#" className="underline">Instagram</a>
                </div>
              </div>
            </div>

            <div className="p-6 bg-black text-white">
              <h4 className="text-xs uppercase tracking-widest mb-4 opacity-70 italic font-serif text-white">Jadwal Pelayanan</h4>
              <div className="space-y-3">
                <div className="flex justify-between text-xs border-b border-white/20 pb-2">
                  <span>Senin - Kamis</span>
                  <span className="data-value text-white">08.00 - 15.30</span>
                </div>
                <div className="flex justify-between text-xs border-b border-white/20 pb-2">
                  <span>Jumat</span>
                  <span className="data-value text-white">08.00 - 11.30</span>
                </div>
              </div>
            </div>
          </aside>

        </div>
      </main>

      {/* Footer Info */}
      <footer className="max-w-7xl mx-auto px-6 mt-20 pt-10 border-t border-black flex flex-col md:flex-row justify-between items-start gap-8">
        <div className="max-w-md">
          <h5 className="font-bold uppercase tracking-tight mb-2">Rumah Data Kependudukan</h5>
          <p className="text-xs text-muted leading-relaxed uppercase">
            Platform ini dikelola oleh Pemerintah Desa Ladang Peris bersama Karang Taruna dan BPD untuk mendukung transparansi data publik di wilayah pedesaan.
          </p>
        </div>
        <div className="flex gap-12">
          <div>
            <h6 className="col-header mb-4">Data Source</h6>
            <p className="text-[10px] font-mono">DUKCAPIL BATANGHARI<br/>PD PROFIL DESA 2024</p>
          </div>
          <div>
            <h6 className="col-header mb-4">Developers</h6>
            <p className="text-[10px] font-mono">TIM IT DESA<br/>LADANG PERIS CREATIVE</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function StatBox({ icon, label, value, trend, sub }: { icon: React.ReactNode, label: string, value: string | number, trend?: string, sub?: string }) {
  return (
    <div className="p-8 bg-white flex flex-col justify-between group hover:bg-black transition-colors duration-300">
      <div className="flex justify-between items-start mb-6">
        <div className="p-2 border border-black group-hover:border-white group-hover:text-white transition-colors">
          {icon}
        </div>
        {trend && (
          <span className="text-[10px] font-mono bg-village-secondary px-2 py-1 border border-black group-hover:bg-white group-hover:text-black transition-colors">
            {trend}
          </span>
        )}
      </div>
      <div>
        <h4 className="col-header group-hover:text-white group-hover:opacity-60 mb-1">{label}</h4>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold tracking-tighter group-hover:text-white transition-colors">
             {value}
          </span>
          {sub && <span className="text-xs font-mono opacity-50 group-hover:text-white">{sub}</span>}
        </div>
      </div>
    </div>
  );
}

function DataRow({ label, value, detail }: { label: string, value: string, detail: string }) {
  return (
    <div className="data-row grid grid-cols-[1fr,100px,1.5fr] p-4 text-sm items-center">
      <span className="font-medium uppercase tracking-tight">{label}</span>
      <span className="data-value font-bold text-lg">{value}</span>
      <span className="text-[10px] uppercase opacity-50 text-right">{detail}</span>
    </div>
  );
}
