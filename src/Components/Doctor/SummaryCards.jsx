import React from "react";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { FaCalendarCheck, FaUserFriends, FaBan } from "react-icons/fa";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip
);

const stats = [
  {
    title: "Total Appointments",
    value: 658,
    change: "+95%",
    icon: <FaCalendarCheck />,
    border: "border-indigo-500 text-indigo-500",
    badge: "bg-green-100 text-green-700",
    data: [100, 120, 130, 125, 160, 200, 220],
    color: "#4f46e5",
  },
  {
    title: "Online Consultations",
    value: 125,
    change: "-15%",
    icon: <FaUserFriends />,
    border: "border-red-500 text-red-500",
    badge: "bg-red-100 text-red-700",
    data: [80, 70, 60, 90, 85, 78, 75],
    color: "#ef4444",
  },
  {
    title: "Cancelled Appointments",
    value: 35,
    change: "+45%",
    icon: <FaBan />,
    border: "border-green-500 text-green-500",
    badge: "bg-green-100 text-green-700",
    data: [20, 22, 21, 25, 27, 30, 35],
    color: "#22c55e",
  },
];

export default function SummaryCards() {
  const chartOptions = {
    responsive: true,
    plugins: { legend: { display: false }, tooltip: { enabled: false } },
    scales: { x: { display: false }, y: { display: false } },
    elements: { point: { radius: 0 } },
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((item, i) => (
        <div
          key={i}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-5"
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">
                {item.title}
              </p>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">
                  {item.value}
                </h3>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${item.badge}`}
                >
                  {item.change}
                </span>
              </div>
            </div>

            <span
              className={`p-2 rounded-md border ${item.border} text-xl flex-shrink-0`}
            >
              {item.icon}
            </span>
          </div>

          {/* Small sparkline chart */}
          <div className="h-16">
            <Line
              data={{
                labels: item.data.map((_, idx) => idx + 1),
                datasets: [
                  {
                    data: item.data,
                    borderColor: item.color,
                    backgroundColor: "transparent",
                    borderWidth: 2,
                    tension: 0.4,
                  },
                ],
              }}
              options={chartOptions}
            />
          </div>

          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            In last 7 days
          </p>
        </div>
      ))}
    </div>
  );
}
