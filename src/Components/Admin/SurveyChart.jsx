import React, { useState } from "react";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Filler
);

export default function SurveyChart() {
  const [filter, setFilter] = useState("Daily");

  const data = {
    labels: ["04 Nov", "05 Nov", "06 Nov", "07 Nov", "08 Nov"],
    datasets: [
      {
        label: "New Test2",
        data: [4, 6, 7, 8, 9],
        fill: true,
        backgroundColor: "rgba(59,130,246,0.15)", // blue fill
        borderColor: "#3b82f6", // blue-500
        pointBackgroundColor: "#3b82f6",
        pointBorderColor: "#fff",
        tension: 0.4,
      },
      {
        label: "Old Test2",
        data: [2, 3, 5, 6, 7],
        fill: true,
        backgroundColor: "rgba(249,115,22,0.15)", // orange fill
        borderColor: "#f97316", // orange-500
        pointBackgroundColor: "#f97316",
        pointBorderColor: "#fff",
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      intersect: false,
      mode: "index",
    },
    plugins: {
      legend: {
        position: "top",
        labels: {
          color: "#6b7280",
          usePointStyle: true,
          boxWidth: 8,
        },
      },
      tooltip: {
        backgroundColor: "#1f2937",
        titleColor: "#fff",
        bodyColor: "#fff",
        borderColor: "#374151",
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        ticks: { color: "#6b7280" },
        grid: { display: false },
      },
      y: {
        ticks: { color: "#6b7280" },
        grid: { color: "rgba(229,231,235,0.5)" },
      },
    },
  };

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-lg shadow-sm p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
          Garphjs
        </h2>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border border-gray-300 dark:border-gray-600 bg-transparent text-sm rounded-md px-2 py-1 text-gray-700 dark:text-gray-200"
        >
          <option>Daily</option>
          <option>Weekly</option>
          <option>Monthly</option>
        </select>
      </div>

      {/* Chart */}
      <div className="h-64">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}
