import { useState } from "react";
import { ImageIcon, X, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "../ui/button";

interface CreatePostCardProps {
  onCreatePost: (content: string, image: File | null) => Promise<void>;
}

export const CreatePostCard = ({ onCreatePost }: CreatePostCardProps) => {
  const [newPost, setNewPost] = useState("");
  const [newPostImage, setNewPostImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [loading, setLoading] = useState(false); // NEW

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setNewPostImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
    e.target.value = "";
  };

  const removeImage = () => {
    setNewPostImage(null);
    setImagePreview("");
  };

  const handleSubmit = async () => {
    if (!newPost.trim()) return;
    setLoading(true); // DISABLE BUTTON AND SHOW LOADING
    try {
      await onCreatePost(newPost, newPostImage);
      setNewPost("");
      setNewPostImage(null);
      setImagePreview("");
    } catch (err) {
      console.error("Error creating post", err);
    } finally {
      setLoading(false); // RE-ENABLE BUTTON
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative bg-(--surface-1) border-2 border-(--border) rounded-2xl md:rounded-3xl shadow-lg p-4 md:p-6 hover:shadow-xl hover:border-(--brand-light) transition-all duration-300"
    >
      <div className="absolute top-0 right-0 w-24 md:w-32 h-24 md:h-32 bg-(--brand-light) opacity-20 blur-3xl rounded-full pointer-events-none" />

      <textarea
        className="w-full border-2 border-(--border) rounded-xl md:rounded-2xl p-3 md:p-4 resize-none text-(--text-1) focus:outline-none focus:ring-2 focus:ring-(--brand) focus:border-(--brand) placeholder:text-(--text-3) transition-all duration-200 bg-(--surface-1) min-h-[80px] md:min-h-[100px] text-sm md:text-base"
        placeholder="Bagikan cerita parenting Anda..."
        value={newPost}
        onChange={(e) => setNewPost(e.target.value)}
      />

      {imagePreview && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-3 md:mt-4 relative rounded-xl md:rounded-2xl overflow-hidden border-2 border-(--brand-light)"
        >
          <img
            src={imagePreview}
            alt="Preview"
            className="w-full max-h-48 md:max-h-64 object-cover"
          />
          <button
            onClick={removeImage}
            className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full hover:bg-red-600 transition-colors shadow-lg"
          >
            <X size={16} />
          </button>
        </motion.div>
      )}

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-4">
        <label className="cursor-pointer">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageSelect}
            className="hidden"
          />
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-(--brand-light) text-(--brand) rounded-xl font-medium hover:bg-(--hover-bg) transition-all shadow-sm text-sm md:text-base"
          >
            <ImageIcon size={18} />
            <span>Foto</span>
          </motion.div>
        </label>

        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="flex-1"
        >
          <Button
            onClick={handleSubmit}
            className="w-full rounded-xl bg-(--brand) hover:bg-(--hover-brand) text-(--brand-contrast) font-semibold transition-all shadow-lg py-2.5 md:py-6 text-sm md:text-base flex items-center justify-center gap-2"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin w-5 h-5" />
                <span>Posting...</span>
              </>
            ) : (
              "Posting Sekarang"
            )}
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
};
