import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen } from "lucide-react";
import { SummaryCards } from "../components/jurnal/summary-cards";
import { JurnalForm } from "../components/jurnal/jurnal-form";
import { ConfirmDialog } from "../components/confirm-dialog";
import { SmartPagination } from "../components/smart-pagination";
import { PageHeader } from "../components/jurnal/page-header";
import { EmptyState } from "../components/jurnal/empty-state";
import { EntryList } from "../components/jurnal/entry-list";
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
  const [currentPage, setCurrentPage] = useState(1);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const entriesPerPage = 5;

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
    window.scrollTo(0, 0);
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
      window.scrollTo({ top: 0, behavior: "smooth" });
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

  // Pagination logic
  const totalPages = Math.ceil(allEntries.length / entriesPerPage);
  const indexOfLastEntry = currentPage * entriesPerPage;
  const indexOfFirstEntry = indexOfLastEntry - entriesPerPage;
  const currentEntries = allEntries.slice(indexOfFirstEntry, indexOfLastEntry);

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 md:py-12 space-y-8">
      {/* Header */}
      <PageHeader 
        showForm={showForm}
        editingId={editingId}
        onAddNew={handleAddNew}
      />

      {/* Summary Cards */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
      >
        <SummaryCards refreshKey={refreshKey} />
      </motion.div>

      {/* Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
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

      {/* Notebook-Style Entries Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="space-y-6"
      >
        <h2 className="text-xl sm:text-2xl font-bold text-(--text-1) flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-(--brand)" />
          Riwayat Perkembangan
        </h2>

        {allEntries.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <EntryList
              currentEntries={currentEntries}
              currentPage={currentPage}
              totalPages={totalPages}
              entriesPerPage={entriesPerPage}
              onEdit={handleEdit}
              onDelete={(id) => setDeleteModal({ open: true, id })}
            />

            {/* Pagination */}
            <SmartPagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </motion.div>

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