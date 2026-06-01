"use-client";

import styles from "./notifications-panel.module.scss";

import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { selectUnreadCount, markAsRead } from "@/redux/features/notifications";
import { useNotifications } from "@/hooks/useNotifications";

export default function NotificationsPanel() {
  const dispatch = useAppDispatch();
  const notifications = useAppSelector(state => state.notifications.items);
  const unreadCount = useAppSelector(selectUnreadCount);
  const { loading, error } = useNotifications();

  const [isOpen, setIsOpen] = useState(false);

  return loading ? (
    <span>Loading...</span>
  ) : error ? (
    <span>Failed to load notifications</span>
  ) : (
    <div className={styles["notifications"]}>
      <button
        className={styles["notifications-bell"]}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "▲" : "▼"} 🔔
        {unreadCount > 0 && (
          <span>({unreadCount})</span>
        )}
      </button>
      {isOpen && (
        <div className={styles["notifications-dropdown"]}>
          <div className={styles["notifications-header"]}>
            {unreadCount > 0 ? (
              <span className={styles["notifications-count"]}>You have {unreadCount} unread notifications</span>
            ) : <span className={styles["notifications-count"]}>You have no new notifications</span>}
          </div>
          <ul className={styles["notifications-list"]}>
            {notifications.map(notification => (
              <li
                key={notification.id}
                className={`${styles["notification-item"]} ${!notification.read ? styles["notification-item--unread"] : ""}`}
              >
                <span className={`${styles["notification-type-indicator"]} ${styles[`notification-type-indicator--${notification.type}`]}`} />
                <div className={styles["notification-content"]}>
                  <span className={styles["notification-title"]}>{notification.title}</span>
                  <span className={styles["notification-message"]}>{notification.message}</span>
                </div>
                {!notification.read && (
                  <button
                    className={styles["notification-read-btn"]}
                    type="button"
                    onClick={() => dispatch(markAsRead(notification.id))}
                  >
                    Mark read
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}