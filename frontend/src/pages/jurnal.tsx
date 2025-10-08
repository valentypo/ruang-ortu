import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  TrendingUp,
  Ruler,
  Weight,
  Calendar,
  BookOpen,
  Pencil,
  Trash2,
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
import api from "../../api/api";

const backendURL = import.meta.env.VITE_BACKEND_URL;
export default function JurnalPage() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    date: "",
    age: "",
    height: "",
    weight: "",
    content: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const [deleteModal, setDeleteModal] = useState<{
    open: boolean;
    id: number | null;
  }>({ open: false, id: null });

  const milestones = [
    {
      id: 1,
      date: "2025-04-15",
      age: "18 bulan",
      height: "82",
      weight: "11.5",
      content: "Mulai bisa berjalan tanpa bantuan",
      status: "normal",
    },
    {
      id: 2,
      date: "2025-03-15",
      age: "17 bulan",
      height: "80",
      weight: "11.2",
      content: "Bisa bilang 5 kata: mama, papa, makan, minum, ayo",
      status: "normal",
    },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async () => {
    if (
      !formData.date ||
      !formData.age ||
      !formData.height ||
      !formData.weight ||
      !formData.content
    ) {
      setMessage("Mohon isi semua field sebelum menyimpan.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const token = localStorage.getItem("accessToken");
      const { data } = await api.post(`${backendURL}/api/journal/`, formData, {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      });

      console.log("New journal entry created:", data.entry);
      setMessage("Entri jurnal berhasil disimpan!");

      setShowForm(false);
      setEditingId(null);
      setFormData({
        date: "",
        age: "",
        height: "",
        weight: "",
        content: "",
      });
    } catch (error: any) {
      setMessage(
        error.response?.data?.message ||
          "Terjadi kesalahan saat menyimpan entri."
      );
    }

    setTimeout(() => {
      setLoading(false);
      setShowForm(false);
      setEditingId(null);
      setFormData({
        date: "",
        age: "",
        height: "",
        weight: "",
        content: "",
      });
    }, 1000);
  };

  const handleEdit = (id: number) => {
    const milestone = milestones.find((m) => m.id === id);
    if (milestone) {
      setFormData({
        date: milestone.date,
        age: milestone.age,
        height: milestone.height,
        weight: milestone.weight,
        content: milestone.content,
      });
      setEditingId(id);
      setShowForm(true);
    }
  };

  const confirmDelete = (id: number) => {
    setDeleteModal({ open: true, id });
  };

  const handleDelete = () => {
    if (deleteModal.id !== null) {
      console.log("Deleting milestone:", deleteModal.id);
      // You can replace this with API call later
    }
    setDeleteModal({ open: false, id: null });
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 md:py-12 space-y-8 relative">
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
            onClick={() => {
              setEditingId(null);
              setFormData({
                date: "",
                age: "",
                height: "",
                weight: "",
                content: "",
              });
              setShowForm(!showForm);
            }}
            className="gap-2 bg-(--brand) text-(--brand-contrast) hover:opacity-90 shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">
              {showForm ? "Tutup Form" : "Tambah Catatan"}
            </span>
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
                  <p className="text-lg font-bold text-(--foreground)">
                    {value}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add/Edit Entry Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: {
                type: "spring",
                damping: 20,
                stiffness: 300,
              },
            }}
            exit={{
              opacity: 0,
              y: -20,
              transition: {
                duration: 0.2,
              },
            }}
          >
            <Card className="shadow-medium border border-(--border) bg-(--surface) overflow-hidden">
              <motion.div
                initial={{ x: -20 }}
                animate={{ x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <CardHeader>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    <CardTitle className="text-(--foreground)">
                      {editingId ? "Edit Catatan" : "Tambah Catatan Baru"}
                    </CardTitle>
                    <CardDescription className="text-(--muted)">
                      {editingId
                        ? "Perbarui informasi perkembangan anak"
                        : "Catat perkembangan terbaru anak Anda"}
                    </CardDescription>
                  </motion.div>
                </CardHeader>
              </motion.div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">Tanggal</Label>
                      <Input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="age">Usia</Label>
                      <Input
                        id="age"
                        placeholder="Contoh: 18 bulan"
                        value={formData.age}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="height">Tinggi Badan (cm)</Label>
                      <Input
                        id="height"
                        type="number"
                        placeholder="82"
                        value={formData.height}
                        onChange={handleChange}
                      />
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
                    <Label htmlFor="content">Catatan Milestone</Label>
                    <Input
                      id="content"
                      placeholder="Contoh: Mulai bisa berjalan tanpa bantuan"
                      value={formData.content}
                      onChange={handleChange}
                    />
                  </div>

                  {message && (
                    <p className="text-sm text-(--muted)">{message}</p>
                  )}

                  <div className="flex gap-2 justify-end">
                    <Button
                      variant="outline"
                      className="border-(--brand) text-(--brand) hover:bg-(--brand)/10"
                      onClick={() => {
                        setShowForm(false);
                        setEditingId(null);
                      }}
                    >
                      Batal
                    </Button>
                    <Button
                      disabled={loading}
                      onClick={handleSubmit}
                      className="bg-(--brand) text-(--brand-contrast) hover:opacity-90"
                    >
                      {loading
                        ? "Menyimpan..."
                        : editingId
                        ? "Simpan Perubahan"
                        : "Simpan"}
                    </Button>
                  </div>
                </CardContent>
              </motion.div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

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
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-(--brand) ring-2 ring-white shadow-md"></div>
                  {index < milestones.length - 1 && (
                    <div className="w-0.5 h-full bg-(--brand)/20 mt-2 mb-1"></div>
                  )}
                </div>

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
                      <p className="text-sm text-(--muted)">
                        {new Date(milestone.date).toLocaleDateString("id-ID", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="text-right">
                        <p className="text-sm font-medium text-(--foreground)">
                          {milestone.height} cm • {milestone.weight} kg
                        </p>
                      </div>
                      <div className="flex gap-1">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleEdit(milestone.id)}
                          className="p-2 rounded-full bg-blue-100 hover:bg-blue-200 text-blue-600 transition"
                        >
                          <Pencil size={16} />
                        </motion.button>

                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => confirmDelete(milestone.id)}
                          className="p-2 rounded-full bg-red-100 hover:bg-red-200 text-red-600 transition"
                        >
                          <Trash2 size={16} />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm mt-2 text-(--foreground) leading-relaxed">
                    {milestone.content}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <AnimatePresence>
        {deleteModal.open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-white rounded-xl p-6 shadow-lg w-[90%] max-w-sm text-center"
            >
              <h3 className="text-lg font-semibold text-(--foreground)">
                Hapus Catatan?
              </h3>
              <p className="text-sm text-(--muted) mt-2">
                Apakah Anda yakin ingin menghapus catatan ini? Tindakan ini
                tidak dapat dibatalkan.
              </p>
              <div className="flex justify-center gap-3 mt-5">
                <Button
                  variant="outline"
                  className="border-blue-400 text-blue-500 hover:bg-blue-50"
                  onClick={() => setDeleteModal({ open: false, id: null })}
                >
                  Batal
                </Button>
                <Button
                  className="bg-red-500 hover:bg-red-600 text-white"
                  onClick={handleDelete}
                >
                  Hapus
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
