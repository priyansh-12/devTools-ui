import { createContext, useContext } from "react";

export const ToastContext = createContext(null);

/**
 * Show snackbars from any component:
 *
 *   const toast = useToast();
 *   toast.success("Project created");
 *   toast.error("Unable to save the project", "User Not Available");
 */
export const useToast = () => {
  const toast = useContext(ToastContext);
  if (!toast) {
    throw new Error("useToast must be used inside <ToastProvider>");
  }
  return toast;
};
