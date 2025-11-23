import React from "react";

const topPatients = [
  { name: "Alberto Ripley", phone: "+1 56556 54565", appointments: 20 },
  { name: "Susan Babin", phone: "+1 65658 95654", appointments: 18 },
  { name: "Carol Lam", phone: "+1 55654 56647", appointments: 16 },
  { name: "Marsha Noland", phone: "+1 65668 54558", appointments: 14 },
  { name: "Irma Armstrong", phone: "+1 45214 66568", appointments: 12 },
];

export default function TopPatients() {
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm rounded-lg p-5">
      <div className="flex justify-between items-center mb-4">
        <h5 className="font-semibold">Top Patients</h5>
        <button className="text-sm border border-gray-300 dark:border-gray-600 rounded-md px-3 py-1">
          Weekly ▾
        </button>
      </div>
      <div className="space-y-4">
        {topPatients.map((p, i) => (
          <div
            key={i}
            className="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-2"
          >
            <div>
              <p className="font-medium">{p.name}</p>
              <p className="text-xs text-gray-500">{p.phone}</p>
            </div>
            <span className="text-xs border border-blue-500 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-md">
              {p.appointments} Appointments
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
