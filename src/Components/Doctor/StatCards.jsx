import React from "react";
import {
  FaUser,
  FaVideo,
  FaCalendarAlt,
  FaClipboardCheck,
  FaCalendarPlus,
  FaRedo,
} from "react-icons/fa";

const statCards = [
  {
    title: "Total Patients",
    value: 658,
    change: "+31% Last Week",
    color: "bg-blue-500",
    icon: <FaUser />,
    changeColor: "text-green-500",
  },
  {
    title: "Video Consultation",
    value: 256,
    change: "-21% Last Week",
    color: "bg-gray-500",
    icon: <FaVideo />,
    changeColor: "text-red-500",
  },
  {
    title: "Rescheduled",
    value: 141,
    change: "+64% Last Week",
    color: "bg-green-500",
    icon: <FaCalendarAlt />,
    changeColor: "text-green-500",
  },
  {
    title: "Pre Visit Bookings",
    value: 524,
    change: "+38% Last Week",
    color: "bg-red-500",
    icon: <FaClipboardCheck />,
    changeColor: "text-green-500",
  },
  {
    title: "Walkin Bookings",
    value: 21,
    change: "+95% Last Week",
    color: "bg-cyan-500",
    icon: <FaCalendarPlus />,
    changeColor: "text-green-500",
  },
  {
    title: "Follow Ups",
    value: 451,
    change: "+76% Last Week",
    color: "bg-green-100 text-green-600",
    icon: <FaRedo />,
    changeColor: "text-green-500",
  },
];

export default function StatCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
      {statCards.map((item, i) => (
        <div
          key={i}
          className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm rounded-lg p-4"
        >
          <div
            className={`w-10 h-10 ${item.color} rounded-md flex items-center justify-center text-white text-lg mb-2`}
          >
            {item.icon}
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {item.title}
          </p>
          <h3 className="text-2xl font-bold">{item.value}</h3>
          <p className={`text-sm ${item.changeColor}`}>{item.change}</p>
        </div>
      ))}
    </div>
  );
}
