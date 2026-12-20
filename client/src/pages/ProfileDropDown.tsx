import { AnimatePresence, motion } from "motion/react";
import {
  ImagePlus,
  LogOut,
  Moon,
  Pencil,
  Settings,
  Sun,
  Trash2,
} from "lucide-react";
import { TbWorldShare } from "react-icons/tb";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { createPortal } from "react-dom";
import { useEffect, useState, type FormEvent } from "react";
import axios from "axios";
import { toast } from "../utils/toast";
import { useTheme } from "../components/Embed/ThemeContext";
import { BACKEND_URL } from "../config";
import { clearContent } from "../store/contentSlice";
import type { AppDispatch } from "../store/store";

type Props = {
  user: {
    name: string | undefined;
    email: string | undefined;
    avatar: string;
    hash: string | null;
  };
  onProfileUpdate?: (profile: { name: string; avatar: string }) => void;
  onStopSharing?: () => void;
  onClose: () => void;
};

export default function ProfileDropDown({ user, onProfileUpdate, onStopSharing, onClose }: Props) {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const [hash, setHash] = useState<string | null>(user.hash ?? null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [deleteArmed, setDeleteArmed] = useState(false);
  const [confirmation, setConfirmation] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileName, setProfileName] = useState(user.name ?? "");
  const [profileAvatarFile, setProfileAvatarFile] =useState<File | null>(null);

const [profileAvatar, setProfileAvatar] =
  useState("");

  useEffect(() => setHash(user.hash ?? null), [user.hash]);

  async function stopSharingBrain() {
    try {
      const res = await axios.delete(
        `${BACKEND_URL}/api/v1/brain/share`,
        { withCredentials: true },
      );
      setHash(res.data.hash);
      onStopSharing?.();
      onClose();
      if (hash) {
        toast("Stop Sharing Brain", {
          position: "bottom-right",
          theme: "colored",
          type: "success",
          autoClose: 3000,
        });
      }
    } catch {
      toast("Internal Server Error", {
        position: "bottom-right",
        theme: "colored",
        type: "error",
        autoClose: 3000,
      });
    }
  }

  async function logout() {
    try {
      setLoggingOut(true);
      await axios.post(`${BACKEND_URL}/api/v1/auth/logout`, {}, { withCredentials: true });
      localStorage.clear();
      localStorage.setItem("mentis.signed-out", "true");
      sessionStorage.clear();
      dispatch(clearContent());
      onClose();
      navigate("/", { replace: true });
    } catch {
      toast("Could not log out. Please try again.", {
        position: "bottom-right",
        theme: "colored",
        type: "error",
        autoClose: 3000,
      });
    } finally {
      setLoggingOut(false);
    }
  }

  async function deleteAccount() {
    if (confirmation !== "DELETE") return;
    try {
      setDeleting(true);
      await axios.delete(`${BACKEND_URL}/api/v1/users/me`, { withCredentials: true });
      localStorage.clear();
      localStorage.setItem("mentis.signed-out", "true");
      sessionStorage.clear();
      dispatch(clearContent());
      try {
        await axios.post(`${BACKEND_URL}/api/v1/auth/logout`, {}, { withCredentials: true });
      } catch {
        // Account deletion succeeded; continue to sign-in even if cookie cleanup fails.
      }
      toast("Your account has been deleted.", {
        position: "bottom-right",
        theme: "colored",
        type: "success",
        autoClose: 3000,
      });
      onClose();
      navigate("/", { replace: true });
    } catch (error: any) {
      toast(error?.response?.data?.message || "Account deletion failed. Please try again.", {
        position: "bottom-right",
        theme: "colored",
        type: "error",
        autoClose: 3000,
      });
    } finally {
      setDeleting(false);
    }
  }

  const isSharing = Boolean(hash);

function openProfileEditor() {
  setProfileName(user.name ?? "");
  setProfileAvatar(user.avatar ?? "");
  setProfileAvatarFile(null);
  setEditingProfile(true);
}

  function selectProfilePicture(file?: File) {
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    toast("Choose an image file for your profile picture.", {
      position: "bottom-right",
      theme: "colored",
      type: "error",
      autoClose: 3000,
    });

    return;
  }

  if (file.size > 2 * 1024 * 1024) {
    toast("Image size must be less than 2 MB.", {
      position: "bottom-right",
      theme: "colored",
      type: "error",
      autoClose: 3000,
    });

    return;
  }

  // Store the actual file
  setProfileAvatarFile(file);

  // Create only a temporary browser preview
  const previewUrl = URL.createObjectURL(file);
  setProfileAvatar(previewUrl);
}

async function saveProfile(
  event: FormEvent<HTMLFormElement>
) {
  event.preventDefault();

  const name = profileName.trim();

  if (!name && !profileAvatarFile) {
    return;
  }

  const formData = new FormData();

  if (name) {
    formData.append("name", name);
  }

  if (profileAvatarFile) {
    formData.append(
      "avatar",
      profileAvatarFile
    );
  }

  try {
    const response = await axios.patch(
      `${BACKEND_URL}/api/v1/users/me/profile`,
      formData,
      {
        withCredentials: true,
      }
    );

    const updatedUser = response.data.user;

    setProfileName(updatedUser.name);
    setProfileAvatar(updatedUser.avatar);

    onProfileUpdate?.(updatedUser);
    setEditingProfile(false);

    toast("Profile updated successfully.", {
      position: "bottom-right",
      theme: "colored",
      type: "success",
      autoClose: 3000,
    });
  } catch (error: any) {
    const message =
      error.response?.data?.message ||
      "Unable to update profile.";

    toast(message, {
      position: "bottom-right",
      theme: "colored",
      type: "error",
      autoClose: 3000,
    });
  }
}
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: -6, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.18 }}
        onMouseDown={(e) => e.stopPropagation()}
        className="max-h-[calc(100dvh-1.5rem)] w-[min(22rem,calc(100vw-1.5rem))] overflow-y-auto rounded-2xl border border-slate-200 bg-white font-medium text-slate-800 shadow-xl dark:border-white/10 dark:bg-[#0C1227] dark:text-white"
      >
        <div className="p-3 sm:p-4">
          <div className="flex min-w-0 items-center gap-3 rounded-xl bg-slate-50 p-3 dark:bg-white/5">
            <motion.button
              type="button"
              onClick={() => { openProfileEditor(); setSettingsOpen(true); }}
              aria-label="Edit profile picture and name"
              className="group relative grid h-12 w-12 shrink-0 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0C1227]"
            >
              <img src={user.avatar} className="h-12 w-12 rounded-full object-cover" alt="" />
              <span className="absolute inset-0 grid place-items-center rounded-full bg-black/0 text-white transition group-hover:bg-black/40 group-focus-visible:bg-black/40">
                <Pencil size={16} className="opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100" />
              </span>
              <span className="absolute -bottom-0.5 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-green-500 dark:border-[#0C1227]" />
            </motion.button>
            <div className="min-w-0">
              <h2 className="truncate font-semibold text-slate-900 dark:text-white">{user.name}</h2>
              <p className="truncate text-sm text-slate-500 dark:text-slate-400">{user.email}</p>
            </div>
          </div>
        </div>

        <div className="space-y-1 px-2 pb-2">
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left transition hover:bg-slate-100 dark:hover:bg-white/10"
          >
            <Settings size={20} />
            <span className="flex-1">Account settings</span>
          </button>

          <div className="flex min-h-12 items-center gap-3 rounded-xl px-3 transition hover:bg-slate-100 dark:hover:bg-white/5">
            <TbWorldShare size={20} />
            <span className="flex-1">Stop sharing</span>
            <motion.button
              type="button"
              onClick={stopSharingBrain}
              aria-label={isSharing ? "Stop sharing brain" : "Enable brain sharing"}
              aria-pressed={isSharing}
              whileTap={{ scale: 0.94 }}
              className={`relative h-7 w-12 shrink-0 rounded-full p-1 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0C1227] ${isSharing ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-600"}`}
            >
              <motion.span
                animate={{ x: isSharing ? 20 : 0 }}
                transition={{ type: "spring", stiffness: 320, damping: 22, mass: 0.7 }}
                className="block h-5 w-5 rounded-full bg-white shadow-sm ring-1 ring-black/5"
              />
            </motion.button>
          </div>

          <div className="flex min-h-12 items-center gap-3 rounded-xl px-3 transition hover:bg-slate-100 dark:hover:bg-white/5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ opacity: 0, rotate: -35, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 35, scale: 0.7 }}
                transition={{ duration: 0.16 }}
                className="grid h-5 w-5 place-items-center"
              >
                {theme === "dark" ? <Moon size={20} /> : <Sun size={20} />}
              </motion.span>
            </AnimatePresence>
            <span className="flex-1">Dark mode</span>
            <motion.button
              type="button"
              onClick={(event) => {
                const bounds = event.currentTarget.getBoundingClientRect();
                toggleTheme({ x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 });
              }}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              aria-pressed={theme === "dark"}
              whileTap={{ scale: 0.94 }}
              className={`relative h-7 w-12 shrink-0 rounded-full p-1 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0C1227] ${theme === "dark" ? "bg-[#5046E4]" : "bg-slate-300"}`}
            >
              <motion.span
                animate={{ x: theme === "dark" ? 20 : 0 }}
                transition={{ type: "spring", stiffness: 320, damping: 22, mass: 0.7 }}
                className="block h-5 w-5 rounded-full bg-white shadow-sm ring-1 ring-black/5"
              />
            </motion.button>
          </div>
        </div>

        <div className="border-t border-slate-200 p-2 dark:border-white/10">
          <button
            type="button"
            onClick={logout}
            disabled={loggingOut}
            className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-slate-600 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-60 dark:text-slate-300 dark:hover:bg-red-500/10 dark:hover:text-red-300"
          >
            <LogOut size={20} />
            <span>{loggingOut ? "Logging out…" : "Log out"}</span>
          </button>
        </div>
      </motion.div>

      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
        {settingsOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => e.stopPropagation()}
            className="fixed inset-0 z-70 flex items-center justify-center overflow-y-auto bg-black/50 p-3 sm:p-6"
          >
            <motion.section
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="account-settings-title"
              className="my-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl dark:border-white/10 dark:bg-[#0C1227] dark:text-white sm:p-6"
            >
              <header className="flex items-start justify-between gap-3">
                <div>
                  <h2 id="account-settings-title" className="text-xl font-semibold">Account settings</h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Manage your sign-in and account.</p>
                </div>
                <button
                  type="button"
                  onClick={() => { setSettingsOpen(false); setDeleteArmed(false); setConfirmation(""); }}
                  aria-label="Close account settings"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 dark:hover:bg-white/10"
                >
                  <span aria-hidden="true" className="text-2xl leading-none">×</span>
                </button>
              </header>

              <form onSubmit={saveProfile} className="mt-5 rounded-xl border border-slate-200 p-4 dark:border-white/10">
                <div className="flex items-start gap-3">
                  <ImagePlus size={20} className="mt-0.5 shrink-0 text-[#5046E4]" />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-medium">Edit profile</h3>
                    <p className="mt-1 text-sm leading-5 text-slate-500 dark:text-slate-400">
                      Update the name and picture shown on your account.
                    </p>
                    {editingProfile ? (
                      <div className="mt-4 space-y-4">
                        <div className="flex flex-col items-center gap-2">
                          <div className="relative grid h-20 w-20 place-items-center">
                            <img src={profileAvatar} alt="Profile preview" className="h-20 w-20 rounded-full object-cover" />
                            <label aria-label="Choose profile picture" className="absolute bottom-0 right-0 grid h-8 w-8 cursor-pointer place-items-center rounded-full border-2 border-white bg-[#5046E4] text-white shadow transition hover:bg-[#4338ca] dark:border-[#0C1227]">
                              <Pencil size={14} />
                              <input type="file" accept="image/*" onChange={(event) => selectProfilePicture(event.target.files?.[0])} className="sr-only" />
                            </label>
                          </div>
                          <span className="text-xs text-slate-500 dark:text-slate-400">Click the pencil to change your photo</span>
                        </div>
                        <label htmlFor="profile-name" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                          Name
                          <input id="profile-name" required maxLength={80} value={profileName} onChange={(event) => setProfileName(event.target.value)} className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-base text-slate-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/15 dark:border-white/15 dark:bg-white/5 dark:text-white" />
                        </label>
                        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                          <button type="button" onClick={() => setEditingProfile(false)} className="min-h-11 rounded-lg border border-slate-300 px-3 text-sm font-medium dark:border-white/15 cursor-pointer">Cancel</button>
                          <button type="submit" className="min-h-11 rounded-lg bg-[#5046E4] px-3 text-sm font-semibold text-white transition hover:bg-[#4338ca] cursor-pointer">Save profile</button>
                        </div>
                      </div>
                    ) : (
                      <button type="button" onClick={openProfileEditor} className="mt-3 min-h-11 rounded-lg border border-slate-300 px-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/10">
                        Edit profile
                      </button>
                    )}
                  </div>
                </div>
              </form>

              <div className="mt-4 rounded-xl border border-red-200 p-4 dark:border-red-400/20">
                <div className="flex items-start gap-3">
                  <Trash2 size={20} className="mt-0.5 shrink-0 text-red-600" />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-medium text-red-700 dark:text-red-300">Delete account permanently</h3>
                    <p className="mt-1 text-sm leading-5 text-slate-500 dark:text-slate-400">
                      This permanently deletes your account and saved Mentis content.
                    </p>
                    {!deleteArmed ? (
                      <button
                        type="button"
                        onClick={() => setDeleteArmed(true)}
                        className="mt-3 min-h-11 rounded-lg bg-red-600 px-3 text-sm font-semibold text-white transition hover:bg-red-700"
                      >
                        Delete account
                      </button>
                    ) : (
                      <div className="mt-3 space-y-2">
                        <label htmlFor="delete-confirmation" className="block text-sm text-slate-600 dark:text-slate-300">
                          Type <strong className="font-semibold text-red-600">DELETE</strong> to confirm.
                        </label>
                        <input
                          id="delete-confirmation"
                          autoComplete="off"
                          value={confirmation}
                          onChange={(e) => setConfirmation(e.target.value)}
                          className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-base outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/15 dark:border-white/15 dark:bg-white/5 dark:text-white"
                        />
                        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                          <button
                            type="button"
                            onClick={() => { setDeleteArmed(false); setConfirmation(""); }}
                            className="min-h-11 rounded-lg border border-slate-300 px-3 text-sm font-medium dark:border-white/15"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={deleteAccount}
                            disabled={confirmation !== "DELETE" || deleting}
                            className="min-h-11 rounded-lg bg-red-600 px-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {deleting ? "Deleting…" : "Permanently delete"}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.section>
          </motion.div>
        )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}
