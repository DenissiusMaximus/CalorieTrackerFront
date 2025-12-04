import { useAppDispatch, useAppSelector } from "../hooks/redux";
import {
  hideNotification,
  selectNotifications,
} from "../redux/slices/notifications";
import { AnimatePresence } from "framer-motion";
import NotificationItem from "./NotificationItem";

const NotificationsRoot = () => {
  const dispatch = useAppDispatch();
  const notifications = useAppSelector(selectNotifications);

  return (
    <div className="fixed top-2 left-0 right-0 z-[999] flex justify-center px-2 pointer-events-none">
      <AnimatePresence initial={false}>
        {notifications.map((notification) => (
          <NotificationItem
            key={notification.id}
            notification={notification}
            onClose={(id) => dispatch(hideNotification(id))}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default NotificationsRoot;
