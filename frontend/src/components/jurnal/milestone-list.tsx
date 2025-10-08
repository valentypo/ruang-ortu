import { MilestoneCard } from "./milestone-card";

interface MilestoneListProps {
  milestones: any[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export const MilestoneList = ({
  milestones,
  onEdit,
  onDelete,
}: MilestoneListProps) => (
  <div className="space-y-4">
    <h2 className="text-xl font-semibold text-(--foreground)">
      Riwayat Perkembangan
    </h2>
    {milestones.map((m, i) => (
      <MilestoneCard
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
