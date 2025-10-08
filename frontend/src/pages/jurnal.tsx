import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../components/ui/button";
import { BookOpen, Plus } from "lucide-react";
import { SummaryCards } from "../components/jurnal/summary-cards";
import { JurnalForm } from "../components/jurnal/jurnal-form";
import { MilestoneList } from "../components/jurnal/milestone-list";
import { ConfirmDialog } from "../components/confirm-dialog";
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
  const [deleteModal, setDeleteModal] = useState<{ open: boolean; id: number | null }>({
    open: false,
    id: null,
  });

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
    if (!formData.date || !formData.age || !formData.height || !formData.weight || !formData.content) {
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
    } catch (error: any) {
      setMessage(error.response?.data?.message || "Terjadi kesalahan saat menyimpan entri.");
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

  const handleDelete = () => {
    if (deleteModal.id !== null) {
      console.log("Deleting milestone:", deleteModal.id);
      // Replace this with API call later
    }
    setDeleteModal({ open: false, id: null });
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

      {/* Summary Section */}
      <SummaryCards />

      {/* Add/Edit Form */}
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

      {/* Milestone List */}
      <MilestoneList
        milestones={milestones}
        onEdit={handleEdit}
        onDelete={(id) => setDeleteModal({ open: true, id })}
      />

      {/* Delete Confirmation */}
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