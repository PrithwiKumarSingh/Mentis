import { useState } from "react";
import { motion } from "motion/react";
import { FaLinkedin, FaSquareXTwitter } from "react-icons/fa6";
import { IoLogoWhatsapp } from "react-icons/io";
import { IoCheckmarkDoneOutline, IoClose } from "react-icons/io5";
import { TbMailFilled } from "react-icons/tb";
import { GoCopy } from "react-icons/go";
import { SocalMediaIcon } from "../icons/SocialMediaIcon";
import { FRONTEND_URL } from "../../config";
import { Slide, toast } from "react-toastify";

interface Metadata {
  title?: string;
  description?: string;
}

export function ShareContentModel({
  open,
  onClose,
  metadata,
  hash,
  link,
}: {
  open: boolean;
  onClose: () => void;
  metadata?: Metadata;
  link?: string;
  hash?: string;
}) {
  const [copied, setCopied] = useState(false);
  const linkUrl = link || `${FRONTEND_URL}/share/${hash}`;

  async function copyLink() {
    await navigator.clipboard.writeText(linkUrl);
    setCopied(true);
    toast("Link copied Successfully", {
      position: "bottom-right",
      theme: "colored",
      type: "info",
      transition: Slide,
      autoClose: 3000,
    });
    window.setTimeout(() => setCopied(false), 5000);
  }

  const shareText = `${metadata?.title ?? ""}\n\n${metadata?.description ?? ""}`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(linkUrl)}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${shareText}\n\n${linkUrl}`)}`;
  const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(linkUrl)}`;
  const emailUrl = `mailto:?subject=${encodeURIComponent(metadata?.title ?? "")}&body=${encodeURIComponent(`${metadata?.description ?? ""}\n\n${link}`)}`;

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center overflow-y-auto bg-black/50 p-3 sm:p-6">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="share-content-title"
        className="my-auto w-full max-w-md rounded-2xl border border-gray-200 bg-white p-4 shadow-2xl dark:border-white/10 dark:bg-[#0C1227] dark:text-white sm:p-6"
      >
        <header className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 id="share-content-title" className="text-xl font-semibold text-slate-900 dark:text-white sm:text-2xl">
              Share with friends
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Copy this link or share it with someone.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <IoClose size={24} />
          </button>
        </header>

        <label htmlFor="share-link" className="mt-5 block text-sm font-medium text-slate-700 dark:text-slate-200">
          Share link
        </label>
        <div className="mt-1.5 flex min-w-0 gap-2">
          <input
            id="share-link"
            readOnly
            value={linkUrl}
            className="min-h-11 min-w-0 flex-1 truncate rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
          />
          <button
            type="button"
            onClick={copyLink}
            aria-label={copied ? "Link copied" : "Copy link"}
            className="flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#5046E4] px-3 text-sm font-medium text-white transition hover:bg-[#4338ca]"
          >
            {copied ? <IoCheckmarkDoneOutline size={18} /> : <GoCopy size={18} />}
            <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>

        <div className="mt-5">
          <p className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-200">Share using</p>
          <div className="grid grid-cols-4 gap-2">
            <div className="grid min-h-12 place-items-center rounded-lg border border-slate-200 transition hover:bg-slate-50 dark:border-white/10 dark:hover:bg-white/5">
              <SocalMediaIcon Icon={<IoLogoWhatsapp size={30} />} url={hash ? `https://wa.me/?text=${encodeURIComponent(linkUrl)}` : whatsappUrl} color="text-[#25D366]" />
            </div>
            <div className="grid min-h-12 place-items-center rounded-lg border border-slate-200 transition hover:bg-slate-50 dark:border-white/10 dark:hover:bg-white/5">
              <SocalMediaIcon Icon={<FaSquareXTwitter size={28} />} url={hash ? `https://twitter.com/intent/tweet?url=${encodeURIComponent(linkUrl)}` : twitterUrl} color="text-black dark:text-white" />
            </div>
            <div className="grid min-h-12 place-items-center rounded-lg border border-slate-200 transition hover:bg-slate-50 dark:border-white/10 dark:hover:bg-white/5">
              <SocalMediaIcon Icon={<FaLinkedin size={28} />} url={hash ? `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(linkUrl)}` : linkedinUrl} color="text-[#0077B5]" />
            </div>
            <div className="grid min-h-12 place-items-center rounded-lg border border-slate-200 transition hover:bg-slate-50 dark:border-white/10 dark:hover:bg-white/5">
              <SocalMediaIcon Icon={<TbMailFilled size={30} />} url={hash ? `mailto:?subject=${encodeURIComponent(linkUrl)}` : emailUrl} color="text-slate-500" />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
