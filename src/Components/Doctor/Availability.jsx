import React from "react";
import { FaClock } from "react-icons/fa";

const availability = [
  { day: "Mon", time: "11:00 PM - 12:30 PM" },
  { day: "Tue", time: "11:00 PM - 12:30 PM" },
  { day: "Wed", time: "11:00 PM - 12:30 PM" },
  { day: "Thu", time: "11:00 PM - 12:30 PM" },
  { day: "Fri", time: "11:00 PM - 12:30 PM" },
  { day: "Sat", time: "11:00 PM - 12:30 PM" },
  { day: "Sun", time: "Closed", closed: true },
];

export default function Availability() {
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm rounded-lg p-5">
      <div className="flex justify-between items-center mb-4">
        <h5 className="font-semibold">Availability</h5>
        <button className="text-sm border border-gray-300 dark:border-gray-600 rounded-md px-3 py-1">
          Trustcare Clinic ▾
        </button>
      </div>
      {availability.map((day, i) => (
        <div
          key={i}
          className="flex justify-between items-center border-b border-gray-100 dark:border-gray-700 py-2 text-sm"
        >
          <span className="font-medium text-gray-700 dark:text-gray-200">
            {day.day}
          </span>
          <span
            className={`flex items-center ${
              day.closed
                ? "text-red-500"
                : "text-gray-600 dark:text-gray-300"
            }`}
          >
            <FaClock className="mr-1" /> {day.time}
          </span>
        </div>
      ))}
      <button className="mt-3 w-full bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 py-2 rounded-md text-sm">
        Edit Availability
      </button>
    </div>
  );
}
