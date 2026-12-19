/** @format */

import { FaBell, FaHeart, FaComment, FaUserPlus } from "react-icons/fa";

interface NotificationItem {
  id: number;
  type: "like" | "comment" | "follow";
  user: string;
  message: string;
  time: string;
  read: boolean;
}

const notifications: NotificationItem[] = [
  {
    id: 1,
    type: "like",
    user: "Ahmed Mohamed",
    message: "liked your post",
    time: "2 hours ago",
    read: false,
  },
  {
    id: 2,
    type: "comment",
    user: "Sara Ali",
    message: "commented on your post",
    time: "5 hours ago",
    read: false,
  },
  {
    id: 3,
    type: "follow",
    user: "Omar Hassan",
    message: "started following you",
    time: "Yesterday",
    read: true,
  },
];

const Notification = () => {
  const getIcon = (type: NotificationItem["type"]) => {
    switch (type) {
      case "like":
        return <FaHeart className='text-red-500' />;

      case "comment":
        return <FaComment className='text-blue-500' />;

      case "follow":
        return <FaUserPlus className='text-[#70263F]' />;
    }
  };

  return (
    <main className='min-h-screen bg-[#FAF9F6] px-4 py-8 sm:px-6 lg:px-8'>
      <div className='mx-auto max-w-3xl'>
        {/* Header */}
        <div className='mb-8 flex items-center justify-between'>
          <div>
            <h1 className='text-2xl font-bold text-gray-900'>Notifications</h1>

            <p className='mt-1 text-sm text-gray-500'>
              You have {notifications.filter((n) => !n.read).length} unread notifications
            </p>
          </div>

          <div className='flex h-11 w-11 items-center justify-center rounded-full bg-[#70263F]/10'>
            <FaBell className='text-lg text-[#70263F]' />
          </div>
        </div>

        {/* Notifications */}
        <div className='overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm'>
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`flex gap-4 border-b border-gray-100 px-4 py-5 transition last:border-b-0 hover:bg-gray-50 sm:px-6 ${
                !notification.read ? "bg-[#70263F]/3" : ""
              }`}>
              {/* Icon */}
              <div className='relative shrink-0'>
                <div className='flex h-11 w-11 items-center justify-center rounded-full bg-gray-100'>
                  {getIcon(notification.type)}
                </div>

                {!notification.read && (
                  <span className='absolute right-0 top-0 h-2.5 w-2.5 rounded-full bg-[#70263F] ring-2 ring-white' />
                )}
              </div>

              {/* Content */}
              <div className='min-w-0 flex-1'>
                <p className='text-sm leading-6 text-gray-700'>
                  <span className='font-semibold text-gray-900'>{notification.user}</span> {notification.message}
                </p>

                <p className='mt-1 text-xs text-gray-400'>{notification.time}</p>
              </div>

              {/* Unread indicator */}
              {!notification.read && (
                <div className='hidden items-center sm:flex'>
                  <span className='text-xs font-medium text-[#70263F]'>New</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Notification;
