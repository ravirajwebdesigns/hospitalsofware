import React, { useState } from "react";
import { FaCalendarAlt } from "react-icons/fa";

export default function AppointmentsCard() {
  // Track the current date
  const [currentDate, setCurrentDate] = useState(new Date(2025, 9)); // October 2025 (months are 0-indexed)

  const appointments = [
    {
      id: 1,
      title: "General Visit",
      date: "Wed, 05 Apr 2025, 06:30 PM",
      color: "bg-blue-50",
      avatars: [
        "https://randomuser.me/api/portraits/women/45.jpg",
        "https://randomuser.me/api/portraits/men/32.jpg",
      ],
    },
    {
      id: 2,
      title: "General Visit",
      date: "Wed, 05 Apr 2025, 04:10 PM",
      color: "bg-red-50",
      avatars: [
        "https://randomuser.me/api/portraits/men/23.jpg",
        "https://randomuser.me/api/portraits/women/55.jpg",
      ],
    },
    {
      id: 3,
      title: "General Visit",
      date: "Wed, 05 Apr 2025, 10:00 AM",
      color: "bg-indigo-50",
      avatars: [
        "https://randomuser.me/api/portraits/women/61.jpg",
        "https://randomuser.me/api/portraits/women/35.jpg",
      ],
    },
  ];

  // Function to change month
  const handleMonthChange = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  // Helper: Get all days of the current month
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const days = [];

    // Add empty days for previous month to align starting day
    for (let i = 0; i < firstDay.getDay(); i++) {
      days.push(null);
    }

    // Add actual days
    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(i);
    }

    return days;
  };

  const days = getDaysInMonth(currentDate);
  const monthName = currentDate.toLocaleString("default", { month: "long" });
  const year = currentDate.getFullYear();

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-lg shadow-sm p-4 w-full max-w-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
          Appointments
        </h2>
        <select className="border border-gray-300 dark:border-gray-600 bg-transparent text-sm rounded-md px-2 py-1 text-gray-700 dark:bg-gray-800 dark:text-white">
          <option>All Type</option>
          <option>General</option>
          <option>Check-up</option>
        </select>
      </div>

      {/* Calendar */}
      <div className="border border-gray-200 dark:border-gray-700 rounded-md p-3 mb-4">
        <div className="flex items-center justify-between text-sm font-medium mb-2 text-gray-800 dark:text-gray-200">
          <button
            onClick={() => handleMonthChange(-1)}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            &lt;
          </button>
          <span>
            {monthName} {year}
          </span>
          <button
            onClick={() => handleMonthChange(1)}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            &gt;
          </button>
        </div>

        {/* Weekdays */}
        <div className="grid grid-cols-7 text-xs text-center font-medium text-gray-500 dark:text-gray-400 mb-1">
          <span>Su</span>
          <span>Mo</span>
          <span>Tu</span>
          <span>We</span>
          <span>Th</span>
          <span>Fr</span>
          <span>Sa</span>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-7 text-sm text-center text-gray-700 dark:text-gray-300">
          {days.map((day, i) => {
            const isToday =
              day &&
              day === new Date().getDate() &&
              currentDate.getMonth() === new Date().getMonth() &&
              currentDate.getFullYear() === new Date().getFullYear();

            return (
              <span
                key={i}
                className={`py-1.5 cursor-pointer rounded-md ${
                  isToday
                    ? "bg-indigo-600 text-white font-medium"
                    : "hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                {day || ""}
              </span>
            );
          })}
        </div>
      </div>

      {/* Appointments List */}
      <div className="space-y-2 mb-3">
        {appointments.map((item) => (
          <div
            key={item.id}
            className={`flex items-center justify-between p-3 rounded-md ${item.color} `}
          >
            <div>
              <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                {item.title}
              </h4>
              <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mt-1">
                <FaCalendarAlt className="mr-1" />
                {item.date}
              </div>
            </div>
            <div className="flex -space-x-2">
              {item.avatars.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt="avatar"
                  className="w-6 h-6 rounded-full border-2 border-white dark:border-gray-800"
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <button className="w-full text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:bg-gray-100 dark:hover:bg-gray-700 py-2 rounded-md">
        View All Appointments
      </button>
    </div>
  );
}
