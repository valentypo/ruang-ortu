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
    <Card className="shadow-medium border border-(--border) bg-(--surface)">
      <CardHeader>
        <CardTitle className="text-(--foreground)">
          {editingId ? "Edit Catatan" : "Tambah Catatan Baru"}
        </CardTitle>
        <CardDescription className="text-(--muted)">
          {editingId
            ? "Perbarui informasi perkembangan anak"
            : "Catat perkembangan terbaru anak Anda"}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="date">Tanggal</Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={onChange}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="age">Usia</Label>
            <Input
              id="age"
              placeholder="Contoh: 18 bulan"
              value={formData.age}
              onChange={onChange}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="height">Tinggi Badan (cm)</Label>
            <Input
              id="height"
              type="number"
              placeholder="82"
              value={formData.height}
              onChange={onChange}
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
              onChange={onChange}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="content">Catatan Milestone</Label>
          <Input
            id="content"
            placeholder="Contoh: Mulai bisa berjalan tanpa bantuan"
            value={formData.content}
            onChange={onChange}
          />
        </div>

        {message && <p className="text-sm text-(--muted)">{message}</p>}

        <div className="flex gap-2 justify-end">
          <Button
            variant="outline"
            className="border-(--brand) text-(--brand) hover:bg-(--brand)/10"
            onClick={onCancel}
          >
            Batal
          </Button>
          <Button
            disabled={loading}
            onClick={onSubmit}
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
    </Card>
  );
};
