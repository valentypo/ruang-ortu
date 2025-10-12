import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

interface FormData {
  date: string;
  age: string;
  height: string;
  weight: string;
  content: string;
}

interface JurnalFormProps {
  formData: FormData;
  editingId: string | null;
  loading: boolean;
  message: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: () => void;
  onCancel: () => void;
}

export const JurnalForm = ({
  formData,
  editingId,
  loading,
  message,
  onChange,
  onSubmit,
  onCancel,
}: JurnalFormProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="shadow-lg border-2 border-(--border) bg-(--surface)">
        <CardHeader>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <CardTitle className="text-(--text-1) text-2xl">
              {editingId ? "Edit Catatan" : "Tambah Catatan Baru"}
            </CardTitle>
            <CardDescription className="text-(--text-3) mt-1">
              {editingId
                ? "Perbarui informasi perkembangan anak"
                : "Catat perkembangan terbaru anak Anda"}
            </CardDescription>
          </motion.div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.div
              className="space-y-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
            >
              <Label htmlFor="date" className="text-(--text-2)">Tanggal</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={onChange}
                className="border-(--border) bg-(--surface-2) text-(--text-1) focus:border-(--brand) focus:ring-(--brand)"
              />
            </motion.div>

            <motion.div
              className="space-y-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
            >
              <Label htmlFor="age" className="text-(--text-2)">Usia</Label>
              <Input
                id="age"
                placeholder="Contoh: 18 bulan"
                value={formData.age}
                onChange={onChange}
                className="border-(--border) bg-(--surface-2) text-(--text-1) focus:border-(--brand) focus:ring-(--brand) placeholder:text-(--text-3)"
              />
            </motion.div>

            <motion.div
              className="space-y-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Label htmlFor="height" className="text-(--text-2)">Tinggi Badan (cm)</Label>
              <Input
                id="height"
                type="number"
                placeholder="82"
                value={formData.height}
                onChange={onChange}
                className="border-(--border) bg-(--surface-2) text-(--text-1) focus:border-(--brand) focus:ring-(--brand) placeholder:text-(--text-3)"
              />
            </motion.div>

            <motion.div
              className="space-y-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Label htmlFor="weight" className="text-(--text-2)">Berat Badan (kg)</Label>
              <Input
                id="weight"
                type="number"
                step="0.1"
                placeholder="11.5"
                value={formData.weight}
                onChange={onChange}
                className="border-(--border) bg-(--surface-2) text-(--text-1) focus:border-(--brand) focus:ring-(--brand) placeholder:text-(--text-3)"
              />
            </motion.div>
          </div>

          <motion.div
            className="space-y-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <Label htmlFor="content" className="text-(--text-2)">Catatan Milestone</Label>
            <Input
              id="content"
              placeholder="Contoh: Mulai bisa berjalan tanpa bantuan"
              value={formData.content}
              onChange={onChange}
              className="border-(--border) bg-(--surface-2) text-(--text-1) focus:border-(--brand) focus:ring-(--brand) placeholder:text-(--text-3)"
            />
          </motion.div>

          {message && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm text-(--text-2) bg-(--surface-3) p-3 rounded-lg border border-(--border)"
            >
              {message}
            </motion.p>
          )}

          <motion.div
            className="flex gap-2 justify-end pt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant="outline"
                className="border-2 border-(--brand) text-(--brand) hover:bg-(--brand-light) transition-colors"
                onClick={onCancel}
              >
                Batal
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                disabled={loading}
                onClick={onSubmit}
                className="bg-(--brand) text-(--brand-contrast) hover:bg-(--hover-brand) shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {loading
                  ? "Menyimpan..."
                  : editingId
                  ? "Simpan Perubahan"
                  : "Simpan"}
              </Button>
            </motion.div>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
};