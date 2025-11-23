import React from "react";
import {
  AccessTime,
  CheckCircle,
  FitnessCenter,
  LocalDining,
} from "@mui/icons-material"; // Using Material-UI Icons

const activities = [
  {
    icon: <AccessTime className="text-green-500" />,
    title: "Appointment with Primary Care Physician",
    date: "24 Mar 2025, 10:55 AM",
  },
  {
    icon: <CheckCircle className="text-red-500" />,
    title: "Blood Pressure Check (Home Monitoring)",
    date: "24 Apr 2025, 11:00 AM",
  },
  {
    icon: <FitnessCenter className="text-yellow-500" />,
    title: "Physical Therapy Session (Knee strengthening exercises)",
    date: "24 Apr 2025, 11:00 AM",
  },
  {
    icon: <LocalDining className="text-blue-500" />,
    title: "Discuss dietary changes to manage blood sugar",
    date: "24 Apr 2025, 11:00 AM",
  },
];

export default function RecentActivity() {
  return (
    <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg rounded-lg">
      <div className="border-b border-gray-200 dark:border-gray-700 px-5 py-3">
        <h5 className="font-semibold text-gray-800 dark:text-gray-100">
          Recent Activity
        </h5>
      </div>
      <div className="p-5 space-y-4">
        {activities.map((item, index) => (
          <div
            key={index}
            className="flex items-start justify-between hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md p-3 transition-all"
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full">
                {item.icon}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800 dark:text-gray-100">
                  {item.title}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {item.date}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
