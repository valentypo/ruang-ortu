import { useState } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  TrendingUp,
  Ruler,
  Weight,
  Calendar,
  BookOpen,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Badge } from "../components/ui/badge";

export default function JurnalPage() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    date: "",
    age: "",
    height: "",
    weight: "",
    notes: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const milestones = [
    {
      id: 1,
      date: "15 Apr 2025",
      age: "18 bulan",
      height: "82 cm",
      weight: "11.5 kg",
      notes: "Mulai bisa berjalan tanpa bantuan",
      status: "normal",
    },
    {
      id: 2,
      date: "15 Mar 2025",
      age: "17 bulan",
      height: "80 cm",
      weight: "11.2 kg",
      notes: "Bisa bilang 5 kata: mama, papa, makan, minum, ayo",
      status: "normal",
    },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async () => {
    if (!formData.date || !formData.age || !formData.height || !formData.weight) {
      setMessage("⚠️ Mohon isi semua field sebelum menyimpan.");
      return;
    }

    setLoading(true);
    setMessage("");

    // --- panggil api backend buat nyimpen data ---
    //
    // try {
    //   const response = await fetch("https://", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify(formData),
    //   });

    //   if (response.ok) {
    //     setMessage("✅ Catatan berhasil disimpan!");
    //     setFormData({ date: "", age: "", height: "", weight: "", notes: "" });
    //     setShowForm(false);
    //   } else {
    //     setMessage("❌ Gagal menyimpan data. Coba lagi nanti.");
    //   }
    // } catch (error) {
    //   console.error(error);
    //   setMessage("❌ Terjadi kesalahan jaringan.");
    // } finally {
    //   setLoading(false);
    // }
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 md:py-12 space-y-8">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="rounded-xl bg-gradient-to-r from-(--brand)/10 to-(--brand)/5 p-6 border border-(--border)"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="flex items-center gap-2 text-2xl font-semibold text-(--foreground)">
              <BookOpen className="text-(--brand)" size={22} />
              Jurnal Tumbuh Kembang
            </h1>
            <p className="mt-1 text-sm text-(--muted)">
              Catat perkembangan anak dan pantau milestone penting
            </p>
          </div>
          <Button
            onClick={() => setShowForm(!showForm)}
            className="gap-2 bg-(--brand) text-(--brand-contrast) hover:opacity-90 shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Tambah Catatan</span>
          </Button>
        </div>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Calendar, label: "Usia Anak", value: "18 Bulan" },
          { icon: Ruler, label: "Tinggi Badan", value: "82 cm" },
          { icon: Weight, label: "Berat Badan", value: "11.5 kg" },
          { icon: TrendingUp, label: "Status", value: "Normal" },
        ].map(({ icon: Icon, label, value }, i) => (
          <Card
            key={i}
            className="rounded-xl border border-(--border) bg-gradient-to-br from-(--surface) to-(--brand)/5 shadow-sm hover:shadow-md transition-shadow"
          >
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-(--brand)/10 flex items-center justify-center text-(--brand)">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-(--muted)">{label}</p>
                  <p className="text-lg font-bold text-(--foreground)">{value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add Entry Form */}
      {showForm && (
        <Card className="shadow-medium border border-(--border) bg-(--surface)">
          <CardHeader>
            <CardTitle className="text-(--foreground)">
              Tambah Catatan Baru
            </CardTitle>
            <CardDescription className="text-(--muted)">
              Catat perkembangan terbaru anak Anda
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Tanggal</Label>
                <Input id="date" type="date" value={formData.date} onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="age">Usia</Label>
                <Input id="age" placeholder="Contoh: 18 bulan" value={formData.age} onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="height">Tinggi Badan (cm)</Label>
                <Input id="height" type="number" placeholder="82" value={formData.height} onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="weight">Berat Badan (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  step="0.1"
                  placeholder="11.5"
                  value={formData.weight}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Catatan Milestone</Label>
              <Input
                id="notes"
                placeholder="Contoh: Mulai bisa berjalan tanpa bantuan"
                value={formData.notes}
                onChange={handleChange}
              />
            </div>

            {message && <p className="text-sm text-(--muted)">{message}</p>}

            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                className="border-(--brand) text-(--brand) hover:bg-(--brand)/10"
                onClick={() => setShowForm(false)}
              >
                Batal
              </Button>
              <Button
                disabled={loading}
                onClick={handleSubmit}
                className="bg-(--brand) text-(--brand-contrast) hover:opacity-90"
              >
                {loading ? "Menyimpan..." : "Simpan"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Timeline */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-(--foreground)">
          Riwayat Perkembangan
        </h2>
        {milestones.map((milestone, index) => (
          <Card
            key={milestone.id}
            className="rounded-xl border border-(--border) bg-gradient-to-br from-(--surface) to-(--brand)/5 shadow-sm hover:shadow-md transition"
          >
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                {/* Timeline dots */}
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-(--brand) ring-2 ring-white shadow-md"></div>
                  {index < milestones.length - 1 && (
                    <div className="w-0.5 h-full bg-(--brand)/20 mt-2 mb-1"></div>
                  )}
                </div>

                {/* Milestone content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-(--foreground)">
                          {milestone.age}
                        </span>
                        <Badge
                          variant="secondary"
                          className="text-xs bg-(--brand)/10 text-(--brand)"
                        >
                          {milestone.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-(--muted)">{milestone.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-(--foreground)">
                        {milestone.height} • {milestone.weight}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm mt-2 text-(--foreground) leading-relaxed">
                    {milestone.notes}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}