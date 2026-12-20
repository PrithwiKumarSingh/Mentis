import { useRef, useState, type FormEvent, type Ref } from "react";
import axios from "axios";
import { motion } from "motion/react";
import { IoMdClose } from "react-icons/io";
import { BACKEND_URL } from "../../config";
import { toast } from "../../utils/toast";

type Category = "video" | "tweet" | "document" | "link";

const CATEGORIES: { id: Category; label: string; icon: string }[] = [
  { id: "video", label: "Video", icon: "▶" },
  { id: "tweet", label: "Tweet", icon: "𝕏" },
  { id: "document", label: "Document", icon: "▣" },
  { id: "link", label: "Link", icon: "↗" },
];

export function CreateContentModal({
  open,
  onClose,
  refresh,
  onPendingChange,
}: {
  open: boolean;
  onClose: () => void;
  refresh: () => Promise<void> | void;
  onPendingChange?: (pending: boolean) => void;
}) {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [type, setType] = useState<Category>("video");
  const linkRef = useRef<HTMLInputElement>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (loading) return;
    try {
      setLoading(true);
      onPendingChange?.(true);
      onClose();
      const link = linkRef.current?.value;

      await axios.post(
        `${BACKEND_URL}/api/v1/content`,
        { type, title, link },
        { withCredentials: true },
      );
      await refresh();
      onClose();
      toast("Create content successfully", {
        position: "bottom-right",
        theme: "colored",
        type: "success",
        autoClose: 3000,
      });
      setTitle("");
    } catch {
      toast("Input Missing...", {
        position: "bottom-right",
        theme: "colored",
        type: "error",
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
      onPendingChange?.(false);
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center overflow-y-auto bg-black/50 p-3 sm:p-6">
      <motion.form
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        onSubmit={handleSubmit}
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-content-title"
        className="my-auto w-full max-w-md rounded-2xl border border-gray-200 bg-white p-4 shadow-2xl dark:border-white/10 dark:bg-[#0C1227] dark:text-white sm:p-6"
      >
        <header className="mb-5 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 id="create-content-title" className="text-xl font-semibold text-slate-900 dark:text-white sm:text-2xl">
              Add to Mentis
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Save a link to your second brain.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-white/10 dark:hover:text-white hover:cursor-pointer"
          >
            <IoMdClose size={24} />
          </button>
        </header>

        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="cc-title">
            Title
            <input
              id="cc-title"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Give it a name"
              className="mt-1.5 min-h-11 w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#5046E4] focus:ring-2 focus:ring-[#5046E4]/15 dark:border-white/15 dark:bg-white/5 dark:text-white"
            />
          </label>

          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="cc-link">
            Link
            <input
              id="cc-link"
              required
              ref={linkRef}
              placeholder="https://..."
              inputMode="url"
              className="mt-1.5 min-h-11 w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#5046E4] focus:ring-2 focus:ring-[#5046E4]/15 dark:border-white/15 dark:bg-white/5 dark:text-white"
            />
          </label>

          <fieldset>
            <legend className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-200">
              Type
            </legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {CATEGORIES.map((category) => {
                const selected = type === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setType(category.id)}
                    className={`flex min-h-11 min-w-0 items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-sm font-medium transition hover:cursor-pointer ${
                      selected
                        ? "border-[#5046E4] bg-[#5046E4]/10 text-[#5046E4] dark:text-violet-300"
                        : "border-slate-200 text-slate-600 hover:border-[#5046E4]/50 dark:border-white/10 dark:text-slate-300"
                    }`}
                  >
                    <span aria-hidden="true">{category.icon}</span>
                    <span className="truncate">{category.label}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-11 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/10 hover:cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="min-h-11 rounded-lg bg-[#5046E4] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#4338ca] disabled:cursor-not-allowed disabled:opacity-60 hover:cursor-pointer"
          >
            {loading ? "Adding…" : "Add content"}
          </button>
        </div>
      </motion.form>
    </div>
  );
}

interface InputProps {
  placeholder: string;
  referance?: Ref<HTMLInputElement>;
  value?: string;
}

export function Input({ placeholder, referance, value }: InputProps) {
  return (
    <input
      defaultValue={value}
      ref={referance}
      placeholder={placeholder}
      type="text"
      className="min-h-11 w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-base outline-none focus:border-[#5046E4] dark:border-white/15 dark:bg-white/5 dark:text-white"
    />
  );
}
