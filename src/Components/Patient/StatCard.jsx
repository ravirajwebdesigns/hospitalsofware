import React from "react";

export default function StatCard({
  title,
  value,
  trend,
  trendColor,
  iconBg,
  icon,
  subtitle,
  unit,
}) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
      <div className="flex items-center mb-3">
        <span
          className={`flex items-center justify-center ${iconBg} text-white w-10 h-10 rounded-full text-lg flex-shrink-0`}
        >
          <i className={`ti ${icon}`}></i>
        </span>
        <div className="ml-3">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {title}
          </p>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            {value}
            {unit && <span className="text-sm font-normal"> {unit}</span>}
          </h3>
        </div>
      </div>
      <div className="flex items-center">
        <span
          className={`px-2 py-0.5 text-xs font-semibold rounded-full bg-opacity-10 ${trendColor}`}
        >
          {trend}
        </span>
        <p className="text-xs text-gray-500 dark:text-gray-400 ml-2">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
