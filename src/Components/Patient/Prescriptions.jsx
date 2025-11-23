import React from "react";
import { EyeIcon, DownloadIcon, DocumentIcon } from "@heroicons/react/outline";

const prescriptions = [
  { title: "Cardiology Prescription", date: "20 Apr 2025" },
  { title: "Dentist Prescription", date: "25 Mar 2025" },
  { title: "Dentist Prescription", date: "16 Mar 2025" },
  { title: "Dentist Prescription", date: "12 Feb 2025" },
  { title: "Cardiology Prescription", date: "04 Jan 2025" },
];

export default function Prescriptions() {
  return (
    <div className="max-w-3xl  bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg rounded-lg flex flex-col overflow-hidden">
      <div className="border-b border-gray-200 dark:border-gray-700 px-5 py-3">
        <h5 className="font-semibold text-gray-800 dark:text-gray-100">
          Prescriptions
        </h5>
      </div>

      <div className="p-5 space-y-4">
        {prescriptions.map((item, i) => (
          <div
            key={i}
            className="flex justify-between items-center border-b border-gray-200 dark:border-gray-600 py-3"
          >
            <div className="flex items-center">
              <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded-full text-gray-800 dark:text-gray-200 mr-3">
                <DocumentIcon className="w-6 h-6" />
              </div>
              <div>
                <h6 className="text-sm font-medium text-gray-800 dark:text-gray-100">
                  {item.title}
                </h6>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {item.date}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400">
                <EyeIcon className="w-5 h-5" />
              </button>
              <button className="p-2 bg-green-500 hover:bg-green-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-green-400">
                <DownloadIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
