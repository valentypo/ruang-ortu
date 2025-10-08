import { useEffect, useState } from "react";
import { Card, CardContent } from "../ui/card";
import { Calendar, Ruler, Weight } from "lucide-react";
import api from "../../../api/api";

export const SummaryCards = ({ refreshKey }: { refreshKey: number }) => {
  const [latestEntry, setLatestEntry] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const backendURL = import.meta.env.VITE_BACKEND_URL;

  const getLatestEntry = async () => {
    try {
      const token = localStorage.getItem("accessToken");
      const { data } = await api.get(`${backendURL}/api/journal/latest`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });

      setLatestEntry(data.latest || null);
    } catch (err: any) {
      console.error("Error fetching latest entry:", err);

      setLatestEntry(null);
      setMessage(
        err.response?.data?.message ||
          "Tidak ada entri ditemukan. Silakan tambahkan jurnal baru."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getLatestEntry();
  }, [refreshKey]);

  const summary = [
    {
      icon: Calendar,
      label: "Usia Anak",
      value: latestEntry?.age ? `${latestEntry.age} Bulan` : "-",
    },
    {
      icon: Ruler,
      label: "Tinggi Badan",
      value: latestEntry?.height ? `${latestEntry.height} cm` : "-",
    },
    {
      icon: Weight,
      label: "Berat Badan",
      value: latestEntry?.weight ? `${latestEntry.weight} kg` : "-",
    },
  ];

  if (loading) {
    return <p className="text-center text-sm text-(--muted)">Memuat data...</p>;
  }

  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {summary.map(({ icon: Icon, label, value }, i) => (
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
    </div>
  );
};
