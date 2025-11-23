import React from "react";
import Chart from "react-apexcharts";

export default function ConsultationChart() {
  const options = {
    chart: {
      type: "donut",
    },
    labels: [
      "Cardiology",
      "Orthopedics",
      "Pediatrics",
      "Neurology",
      "Dentistry",
      "Dermatology",
    ],
    colors: [
      "#4f46e5", // indigo
      "#06b6d4", // cyan
      "#10b981", // green
      "#f59e0b", // amber
      "#ef4444", // red
      "#8b5cf6", // violet
    ],
    legend: {
      position: "right",
      labels: {
        colors: "#6b7280",
      },
    },
    dataLabels: {
      enabled: true,
      style: {
        colors: ["#fff"],
      },
    },
    tooltip: {
      theme: "dark",
    },
  };

  const series = [120, 90, 140, 70, 100, 80];

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm rounded-lg flex flex-col">
      <div className="border-b border-gray-200 dark:border-gray-700 px-5 py-3 flex items-center justify-between">
        <h5 className="font-semibold text-gray-800 dark:text-gray-100">
          Consultation By Department
        </h5>
        <button className="text-sm border border-gray-300 dark:border-gray-600 rounded-md px-3 py-1">
          Monthly ▾
        </button>
      </div>
      <div className="p-5 flex justify-center">
        <Chart options={options} series={series} type="donut" width="380" />
      </div>
    </div>
  );
}
