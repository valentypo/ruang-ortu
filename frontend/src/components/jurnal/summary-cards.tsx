import { Card, CardContent } from "../ui/card";
import { Calendar, Ruler, Weight, TrendingUp } from "lucide-react";

export const SummaryCards = () => {
  const summary = [
    { icon: Calendar, label: "Usia Anak", value: "18 Bulan" },
    { icon: Ruler, label: "Tinggi Badan", value: "82 cm" },
    { icon: Weight, label: "Berat Badan", value: "11.5 kg" },
    { icon: TrendingUp, label: "Status", value: "Normal" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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
  );
};
