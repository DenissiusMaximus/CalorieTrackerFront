import { motion } from "framer-motion";
import Close from "../assets/close.svg?react";
import CheckFilled from "../assets/check-filled.svg?react";
import InfoFilled from "../assets/info-filled.svg?react";
import ErrorFilled from "../assets/error-filled.svg?react";
import type { Notification } from "../utils/types";

interface NotificationItemProps {
  notification: Notification;
  onClose?: (id: string) => void;
}

const NotificationItem = ({ notification, onClose }: NotificationItemProps) => {
  return (
    <motion.div
      key={notification.id}
      initial={{ x: "-100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "-100%", opacity: 0 }}
      className="relative pointer-events-auto flex justify-start items-center gap-2 w-full max-w-md mb-2 px-3 py-3 rounded-lg backdrop-blur-md bg-white/30 border border-slate-400/20 text-gray-900 shadow-lg"
    >
      <div
        className={`
                w-2.5 rounded-l-lg absolute left-0 top-0 bottom-0
                ${
                  notification.type === "success"
                    ? "bg-success"
                    : notification.type === "error"
                    ? "bg-error"
                    : notification.type === "warning"
                    ? "bg-warning"
                    : "bg-info"
                }
              `}
      />
      <div className="ml-2 flex justify-center items-center gap-2">
        {notification.type === "success" && (
          <CheckFilled className="w-9 h-9 text-success" />
        )}
        {notification.type === "warning" && (
          <InfoFilled className="w-9 h-9 text-warning" />
        )}
        {notification.type === "info" && (
          <InfoFilled className="w-9 h-9 text-info" />
        )}
        {notification.type === "error" && (
          <ErrorFilled className="w-9 h-9 text-error" />
        )}
        <div className="flex flex-col">
          <div className="font-bold text-gray-950">
            {notification.type.charAt(0).toUpperCase() +
              notification.type.slice(1)}
          </div>
          <p className="text-sm font-semibold text-gray-800">
            {notification.message}
          </p>
        </div>
      </div>
      <button
        className="absolute top-2 right-2 w-8 h-8 flex justify-center items-center rounded-md hover:bg-gray-200/50 active:bg-gray-200/70 transition-colors"
        onClick={() => onClose?.(notification.id)}
      >
        <Close className="w-5.5 h-5.5 text-gray-600" />
      </button>
    </motion.div>
  );
};

export default NotificationItem;
