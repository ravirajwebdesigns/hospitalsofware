import React from "react";

export default function AppointmentStats() {
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-md rounded-lg p-5 transition-colors">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h5 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
          Appointment Statistics
        </h5>
        <button className="text-sm border border-gray-300 dark:border-gray-600 rounded-md px-5 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
          Monthly ▾
        </button>
      </div>

      {/* Stats (Stacked like d-block) */}
      <div className="space-y-4 mt-4">
        {/* Completed */}
        <div className="flex mt-5 items-center justify-between border border-gray-200 dark:border-gray-700 rounded-md p-5 hover:shadow-sm transition">
          <p className="text-xl font-medium text-gray-700 dark:text-gray-300">
            Completed
          </p>
          <h4 className="text-xl font-bold text-green-600">260</h4>
        </div>

        {/* Pending */}
        <div className="flex mt-20 items-center justify-between border border-gray-200 dark:border-gray-700 rounded-md p-5 hover:shadow-sm transition">
          <p className="text-xl font-medium text-gray-700 dark:text-gray-300">
            Pending
          </p>
          <h4 className="text-xl font-bold text-yellow-500">21</h4>
        </div>

        {/* Cancelled */}
        <div className="flex mt-20 items-center justify-between border border-gray-200 dark:border-gray-700 rounded-md p-5 hover:shadow-sm transition">
          <p className="text-xl font-medium text-gray-700 dark:text-gray-300">
            Cancelled
          </p>
          <h4 className="text-xl font-bold text-red-500">50</h4>
        </div>
        <button className="text-sm border border-gray-300 dark:border-gray-600 rounded-md px-5 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
          Refresh
        </button>
      </div>
    </div>
  );
}
