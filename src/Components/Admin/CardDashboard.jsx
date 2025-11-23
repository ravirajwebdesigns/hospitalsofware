import React from "react";
import { FaCalendarAlt, FaDollarSign } from "react-icons/fa";

export default function CardDashboard() {
  const cards = [
    {
      title: "Test1",
      value: "247",
      percent: "+95%",
      trend: "in last 7 Days",
      icon: <FaCalendarAlt />,
      color: "indigo",
      chart: (
        <div className="flex items-end space-x-1 h-8">
          <div className="w-1.5 bg-indigo-800 h-2 rounded"></div>
          <div className="w-1.5 bg-indigo-800 h-4 rounded"></div>
          <div className="w-1.5 bg-indigo-800 h-5 rounded"></div>
          <div className="w-1.5 bg-indigo-800 h-6 rounded"></div>
          <div className="w-1.5 bg-indigo-800 h-5 rounded"></div>
        </div>
      ),
    },
    {
      title: "Test2",
      value: "4178",
      percent: "+25%",
      trend: "in last 7 Days",
      icon: <FaCalendarAlt />,
      color: "red",
      chart: (
        <svg viewBox="0 0 100 30" className="w-20 h-8 stroke-red-500 fill-none">
          <path
            d="M0,20 Q20,10 40,15 T80,10 100,15"
            strokeWidth="2"
            stroke="currentColor"
          />
        </svg>
      ),
    },
    {
      title: "Test3",
      value: "12178",
      percent: "-15%",
      trend: "in last 7 Days",
      icon: <FaCalendarAlt />,
      color: "sky",
      chart: (
        <div className="flex items-end space-x-1 h-8">
          <div className="w-1.5 bg-sky-500 h-2 rounded"></div>
          <div className="w-1.5 bg-sky-500 h-4 rounded"></div>
          <div className="w-1.5 bg-sky-500 h-5 rounded"></div>
          <div className="w-1.5 bg-sky-500 h-3 rounded"></div>
          <div className="w-1.5 bg-sky-500 h-4 rounded"></div>
        </div>
      ),
    },
    {
      title: "Test4",
      value: "$55,1240",
      percent: "+25%",
      trend: "in last 7 Days",
      icon: <FaDollarSign />,
      color: "green",
      chart: (
        <svg
          viewBox="0 0 100 30"
          className="w-20 h-8 stroke-green-500 fill-none"
        >
          <path
            d="M0,20 Q20,10 40,15 T80,10 100,5"
            strokeWidth="2"
            stroke="currentColor"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className="relative bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-lg shadow-sm p-4 flex justify-between items-center overflow-hidden group hover:shadow-md transition-all"
        >
          <div className="flex flex-col space-y-2 z-10">
            <div className="flex items-center space-x-2">
              <div
                className={`p-2 rounded-full bg-${card.color}-100 text-${card.color}-600`}
              >
                {card.icon}
              </div>
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {card.title}
              </span>
            </div>

            <p className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
              {card.value}
            </p>

            <p
              className={`text-xs font-medium ${
                card.percent.startsWith("-") ? "text-red-500" : "text-green-500"
              }`}
            >
              {card.percent}
              <span className="ml-1 text-gray-400 dark:text-gray-500 font-normal">
                {card.trend}
              </span>
            </p>
          </div>

          <div className="z-10 flex flex-col items-end justify-center">
            {card.chart}
          </div>
        </div>
      ))}
    </div>
  );
}
