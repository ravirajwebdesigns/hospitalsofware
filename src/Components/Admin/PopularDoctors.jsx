import React from "react";

const doctors = [
  { name: "Dr. Alex Morgan", spec: "Cardiologist", bookings: 258 },
  { name: "Dr. Emily Carter", spec: "Pediatrician", bookings: 125 },
  { name: "Dr. David Lee", spec: "Gynecologist", bookings: 115 },
];

export default function PopularDoctors() {
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h5 className="font-semibold">Popular Doctors</h5>
        <select className="border border-gray-300 dark:border-gray-700 bg-transparent rounded text-sm">
          <option>Weekly</option>
          <option>Monthly</option>
          <option>Yearly</option>
        </select>
      </div>
      <div className="space-y-3">
        {doctors.map((doc, i) => (
          <div
            key={i}
            className="border border-gray-200 dark:border-gray-700 p-3 rounded"
          >
            <p className="font-medium">{doc.name}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {doc.spec}
            </p>
            <p className="text-sm mt-2">
              <span className="font-semibold">{doc.bookings}</span> Bookings
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
