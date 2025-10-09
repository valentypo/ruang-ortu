import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../components/ui/button";
import { BookOpen, Plus } from "lucide-react";
import { SummaryCards } from "../components/jurnal/summary-cards";
import { JurnalForm } from "../components/jurnal/jurnal-form";
import { EntriesList } from "../components/jurnal/entries-list";
import { ConfirmDialog } from "../components/confirm-dialog";
import api from "../../api/api";

const backendURL = import.meta.env.VITE_BACKEND_URL;

type Entry = {
  _id: string;
  date: Date;
  age: string;
  height: Number;
  weight: Number;
  content: string;
};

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
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteModal, setDeleteModal] = useState<{
    open: boolean;
    id: string | null;
  }>({
    open: false,
    id: null,
  });
  const [allEntries, setAllEntries] = useState<Entry[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);

  const getAllEntries = async () => {
    try {
      setLoading(true);
      setMessage("");

      const token = localStorage.getItem("accessToken");
      const { data } = await api.get(`${backendURL}/api/journal/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });

      setAllEntries(data.entries || []);
    } catch (err: any) {
      console.error("Error fetching journal entries:", err);
      setMessage(
        err.response?.data?.message ||
          "Gagal memuat entri jurnal. Coba lagi nanti."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllEntries();
  }, []);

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
    const token = localStorage.getItem("accessToken");

    try {
      if (editingId) {
        await api.patch(`${backendURL}/api/journal/${editingId}`, formData, {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        });
        setMessage("Entri jurnal berhasil diperbarui!");
      } else {
        await api.post(`${backendURL}/api/journal/`, formData, {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        });
        setMessage("Entri jurnal berhasil disimpan!");
      }

      await getAllEntries();
      setRefreshKey((prev) => prev + 1);

      setFormData({
        date: "",
        age: "",
        height: "",
        weight: "",
        content: "",
      });
      setEditingId(null);
      setShowForm(false);
    } catch (error: any) {
      console.error("Error saving journal entry:", error);
      setMessage(
        error.response?.data?.message ||
          "Terjadi kesalahan saat menyimpan entri."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (id: string) => {
    const entry = allEntries.find((e) => e._id === id);
    if (entry) {
      setFormData({
        date: new Date(entry.date).toISOString().split("T")[0],
        age: entry.age,
        height: entry.height.toString(),
        weight: entry.weight.toString(),
        content: entry.content,
      });
      setEditingId(id);
      setShowForm(true);
    }
  };

  const handleAddNew = () => {
    // Always reset edit state when adding a new milestone
    setEditingId(null);
    setFormData({
      date: "",
      age: "",
      height: "",
      weight: "",
      content: "",
    });
    setShowForm((prev) => !prev);
  };

  const handleDelete = async () => {
    if (!deleteModal.id) return;

    try {
      const token = localStorage.getItem("accessToken");
      await api.delete(`${backendURL}/api/journal/${deleteModal.id}`, {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      });
      setMessage("Catatan berhasil dihapus!");
      await getAllEntries();
      setRefreshKey((prev) => prev + 1);
    } catch (err: any) {
      console.error("Error deleting entry:", err);
      setMessage(err.response?.data?.message || "Gagal menghapus catatan.");
    } finally {
      setDeleteModal({ open: false, id: null });
    }
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 md:py-12 space-y-8 relative">
      {/* Header */}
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
            onClick={handleAddNew}
            className="gap-2 bg-(--brand) text-(--brand-contrast) hover:opacity-90 shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">
              {showForm && editingId === null ? "Tutup Form" : "Tambah Catatan"}
            </span>
          </Button>
        </div>
      </motion.div>

      <SummaryCards refreshKey={refreshKey} />

      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { type: "spring", damping: 20, stiffness: 300 },
            }}
            exit={{
              opacity: 0,
              y: -20,
              transition: { duration: 0.2 },
            }}
          >
            <JurnalForm
              formData={formData}
              editingId={editingId}
              loading={loading}
              message={message}
              onChange={handleChange}
              onSubmit={handleSubmit}
              onCancel={() => {
                setShowForm(false);
                setEditingId(null);
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <EntriesList
        milestones={allEntries}
        onEdit={handleEdit}
        onDelete={(id) => setDeleteModal({ open: true, id })}
      />

      <ConfirmDialog
        open={deleteModal.open}
        title="Hapus Catatan?"
        message="Apakah Anda yakin ingin menghapus catatan ini? Tindakan ini tidak dapat dibatalkan."
        confirmText="Hapus"
        cancelText="Batal"
        onConfirm={handleDelete}
        onCancel={() => setDeleteModal({ open: false, id: null })}
      />
    </main>
  );
}
