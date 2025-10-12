import { EntryItem } from "./entry-item";

type Entry = {
  _id: string;
  date: Date;
  age: string;
  height: Number;
  weight: Number;
  content: string;
};

type EntryListProps = {
  currentEntries: Entry[];
  currentPage: number;
  totalPages: number;
  entriesPerPage: number;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};

export function EntryList({
  currentEntries,
  currentPage,
  totalPages,
  entriesPerPage,
  onEdit,
  onDelete,
}: EntryListProps) {
  return (
    <div className="relative bg-white rounded-lg shadow-2xl border-2 border-(--border) overflow-hidden">
      {/* Spiral Binding Decoration */}
      <div className="absolute left-0 top-0 bottom-0 w-12 bg-(--surface-2) border-r-2 border-dashed border-(--border) flex flex-col justify-evenly items-center py-4">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="w-6 h-6 rounded-full border-4 border-(--border) bg-(--surface)"
          />
        ))}
      </div>

      {/* Lined Paper Content */}
      <div className="pl-16 pr-6 py-8 md:pl-20 md:pr-10 min-h-[600px]">
        <div className="space-y-0">
          {currentEntries.map((entry, index) => (
            <EntryItem
              key={entry._id}
              entry={entry}
              index={index}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}

          {/* Empty lines to fill the page */}
          {currentEntries.length < entriesPerPage && (
            <>
              {[...Array(entriesPerPage - currentEntries.length)].map(
                (_, i) => (
                  <div
                    key={`empty-${i}`}
                    className="border-b border-(--border)/80 py-6"
                  />
                )
              )}
            </>
          )}
        </div>

        {/* Page Number at bottom */}
        <div className="text-center mt-8 pt-4 border-t border-(--border)">
          <span className="text-sm text-(--text-3) font-mono">
            Halaman {currentPage} dari {totalPages}
          </span>
        </div>
      </div>
    </div>
  );
}
