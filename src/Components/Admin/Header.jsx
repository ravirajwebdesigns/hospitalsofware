import React from "react";
import { FaPlus, FaCalendarAlt } from "react-icons/fa";

export default function Header() {
  return (
    <div className="flex justify-between flex-wrap gap-2 items-center">
      <h2 className="text-xl font-bold">Admin Dashboard</h2>
      <div className="flex gap-2">
        <button className="bg-blue-600 text-white px-3 py-2 rounded flex items-center">
          <FaPlus className="mr-2" /> New Appointment
        </button>
        <button className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-3 py-2 rounded flex items-center">
          <FaCalendarAlt className="mr-2" /> Schedule Availability
        </button>
      </div>
    </div>
  );
}
