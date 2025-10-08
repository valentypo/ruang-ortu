import { EntriesCard } from "./entries-card";

interface EntriesListProps {
  milestones: any[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export const EntriesList = ({
  milestones,
  onEdit,
  onDelete,
}: EntriesListProps) => (
  <div className="space-y-4">
    <h2 className="text-xl font-semibold text-(--foreground)">
      Riwayat Perkembangan
    </h2>
    {milestones.map((m, i) => (
      <EntriesCard
        key={m._id}
        milestone={m}
        index={i}
        total={milestones.length}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    ))}
  </div>
);
