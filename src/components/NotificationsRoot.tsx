import { useAppSelector } from "../hooks/redux";
import { selectNotifications } from "../redux/slices/notifications";
import { AnimatePresence, motion } from "framer-motion";

const NotificationsRoot = () => {
  const notifications = useAppSelector(selectNotifications);
  return (
    <div className="fixed top-2 left-0 right-0 z-[999] flex justify-center px-2 pointer-events-none">
      <AnimatePresence initial={false}>
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            initial={{ x: "-100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "-100%", opacity: 0 }}
            className="relative pointer-events-auto flex justify-start items-center gap-2 w-full max-w-md mb-2 px-3 py-3 rounded-lg backdrop-blur-md bg-white/30 border border-slate-400/20 text-gray-900 shadow-lg"
          >
            <div
              className={`
                w-2 rounded-l-lg absolute left-0 top-0 bottom-0
                ${
                  notification.type === "success"
                    ? "bg-lime-400"
                    : notification.type === "error"
                    ? "bg-red-400"
                    : notification.type === "warning"
                    ? "bg-amber-400"
                    : "bg-sky-400"
                }
              `}
            />
            <p className="text-base ml-3">{notification.message}</p>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default NotificationsRoot;
