import {
  toast as reactToast,
  type ToastContent,
  type ToastOptions,
} from "react-toastify";

function getMessage(content: ToastContent): string {
  if (typeof content === "string" || typeof content === "number") return String(content);
  if (content instanceof Error) return content.message;
  if (content && typeof content === "object") {
    const value = content as { message?: string; response?: { data?: { message?: string } } };
    return value.response?.data?.message || value.message || "Something went wrong. Please try again.";
  }
  return "Something went wrong. Please try again.";
}

function notify(content: ToastContent, options: ToastOptions = {}) {
  const message = getMessage(content);
  const type = options.type ?? "default";
  const toastId = options.toastId ?? `mentis-${type}-${message.trim().toLowerCase()}`;
  if (reactToast.isActive(toastId)) return toastId;

  return reactToast(message, {
    ...options,
    toastId,
    position: "bottom-right",
    theme: document.documentElement.classList.contains("dark") ? "dark" : "light",
    autoClose: 3600,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
  });
}

export const toast = Object.assign(notify, {
  success: (content: ToastContent, options: ToastOptions = {}) => notify(content, { ...options, type: "success" }),
  error: (content: ToastContent, options: ToastOptions = {}) => notify(content, { ...options, type: "error" }),
  info: (content: ToastContent, options: ToastOptions = {}) => notify(content, { ...options, type: "info" }),
  warning: (content: ToastContent, options: ToastOptions = {}) => notify(content, { ...options, type: "warning" }),
});
