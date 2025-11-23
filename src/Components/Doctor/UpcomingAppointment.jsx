import React from "react";
import { FaClock, FaCalendarAlt, FaComments, FaVideo } from "react-icons/fa";

export default function UpcomingAppointment() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-5">
      <div className="flex items-center justify-between mb-4">
        <h5 className="font-semibold text-xl text-gray-800 dark:text-gray-100">
          Upcoming Appointment
        </h5>
        <button className="text-sm text-gray-600 dark:text-gray-300">
          Today ▾
        </button>
      </div>

      <div className="flex items-center gap-3 mt-10 mb-3">
        <img
          src="https://via.placeholder.com/60"
          alt="doctor"
          className="w-12 h-12 rounded-full"
        />
        <div>
          <h6 className="font-medium text-gray-800 dark:text-gray-100">
            Andrew Billard
          </h6>
          <p className="text-sm text-gray-500">#AP455698</p>
        </div>
      </div>

      <h6 className="font-semibold mb-2 text-gray-700 dark:text-gray-200 mt-5">
        General Visit
      </h6>

      <div className="flex gap-3 flex-wrap text-sm text-gray-600 dark:text-gray-300 mb-3 mt-5">
        <p className="flex items-center gap-1">
          <FaCalendarAlt /> Monday, 31 Mar 2025
        </p>
        <p className="flex items-center gap-1">
          <FaClock /> 06:30 PM
        </p>
      </div>

      <button className="w-full bg-indigo-600 text-white py-2 rounded-md mt-5">
        Start Appointment
      </button>
      <div className="flex flex-col sm:flex-row gap-2 mt-5">
        <button className="w-full bg-gray-800 dark:bg-gray-600 text-white py-2 rounded-md flex items-center justify-center gap-1">
          <FaComments /> Chat Now
        </button>

        <button className="w-full border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-2 rounded-md flex items-center justify-center gap-1">
          <FaVideo /> Video Call
        </button>
      </div>
    </div>
  );
}
