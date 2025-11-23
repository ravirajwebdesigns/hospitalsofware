import React from "react";

const appointments = [
  {
    name: "Alberto Ripley",
    date: "27 May 2025 - 09:30 AM",
    mode: "Online",
    status: "Checked Out",
    fee: "$400",
  },
  {
    name: "Susan Babin",
    date: "26 May 2025 - 10:15 AM",
    mode: "Online",
    status: "Checked In",
    fee: "$370",
  },
  {
    name: "Carol Lam",
    date: "25 May 2025 - 02:40 PM",
    mode: "In-Person",
    status: "Cancelled",
    fee: "$450",
  },
];

export default function RecentAppointments() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-5">
      <div className="flex items-center justify-between mb-4">
        <h5 className="font-semibold text-gray-800 dark:text-gray-100">
          Recent Appointments
        </h5>
        <button className="text-sm text-gray-600 dark:text-gray-300">
          Weekly ▾
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left border-b border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300">
              <th className="py-2">Patient</th>
              <th>Date & Time</th>
              <th>Mode</th>
              <th>Status</th>
              <th>Fee</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a, i) => (
              <tr
                key={i}
                className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                <td className="py-3 font-medium">{a.name}</td>
                <td>{a.date}</td>
                <td>{a.mode}</td>
                <td>
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded-full ${
                      a.status === "Cancelled"
                        ? "bg-red-100 text-red-700"
                        : a.status === "Checked Out"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {a.status}
                  </span>
                </td>
                <td className="font-semibold">{a.fee}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
