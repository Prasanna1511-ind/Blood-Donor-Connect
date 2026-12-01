import React, { useState } from "react";
import {
  Bell,
  Droplet,
  CheckCircle,
  Clock,
  Trash2
} from "lucide-react";

import "../styles/Notifications.css";

function Notifications() {

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Blood Request Accepted",
      message: "A donor has accepted your O+ blood request.",
      time: "10 minutes ago",
      type: "success",
      read: false
    },
    {
      id: 2,
      title: "New Blood Request",
      message: "A new blood donation request is available.",
      time: "1 hour ago",
      type: "request",
      read: false
    },
    {
      id: 3,
      title: "Request Status Updated",
      message: "Your blood request status has been updated.",
      time: "Yesterday",
      type: "info",
      read: true
    }
  ]);

  const markAsRead = (id) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const deleteNotification = (id) => {
    setNotifications((previous) =>
      previous.filter((notification) => notification.id !== id)
    );
  };

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  return (
    <div className="notifications-page">

      <div className="notifications-heading">
        <div>
          <h1>Notifications</h1>
          <p>Stay updated with your latest activities.</p>
        </div>

        <div className="notification-count">
          <Bell size={20} />
          {unreadCount} Unread
        </div>
      </div>

      <div className="notification-list">

        {notifications.length > 0 ? (

          notifications.map((notification) => (

            <div
              className={`notification-card ${
                notification.read ? "read" : "unread"
              }`}
              key={notification.id}
            >

              <div className={`notification-icon ${notification.type}`}>

                {notification.type === "success" ? (
                  <CheckCircle />
                ) : notification.type === "request" ? (
                  <Droplet />
                ) : (
                  <Clock />
                )}

              </div>

              <div className="notification-content">

                <h3>{notification.title}</h3>

                <p>{notification.message}</p>

                <span>{notification.time}</span>

              </div>

              <div className="notification-actions">

                {!notification.read && (
                  <button
                    onClick={() => markAsRead(notification.id)}
                  >
                    Mark Read
                  </button>
                )}

                <button
                  className="delete-notification"
                  onClick={() => deleteNotification(notification.id)}
                  aria-label="Delete notification"
                >
                  <Trash2 size={18} />
                </button>

              </div>

            </div>

          ))

        ) : (

          <div className="empty-notifications">
            <Bell size={40} />
            <h3>No Notifications</h3>
            <p>You are all caught up!</p>
          </div>

        )}

      </div>

    </div>
  );
}

export default Notifications;