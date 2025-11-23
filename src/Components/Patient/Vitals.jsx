import React from "react";

const vitals = [
  {
    name: "Weight",
    value: "100",
    unit: "Kg",
    icon: "/assets/img/icons/weight.svg",
  },
  {
    name: "Height",
    value: "154",
    unit: "Cm",
    icon: "/assets/img/icons/rotate-left.svg",
  },
  {
    name: "BMI",
    value: "19.2",
    unit: "kg/cm",
    icon: "/assets/img/icons/user-cirlce-add.svg",
  },
  { name: "Pulse", value: "97%", icon: "/assets/img/icons/driver-2.svg" },
  { name: "SPO2", value: "98%", icon: "/assets/img/icons/wind.svg" },
  {
    name: "Temperature",
    value: "101",
    unit: "C",
    icon: "/assets/img/icons/sun.svg",
  },
];

export default function Vitals() {
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm rounded-lg mb-6">
      <div className="border-b border-gray-200 dark:border-gray-700 px-5 py-3">
        <h5 className="font-semibold text-gray-800 dark:text-gray-100">
          Vitals
        </h5>
      </div>

      <div className="p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {vitals.map((item, i) => (
          <div
            key={i}
            className="flex items-center border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm p-3 bg-gray-50 "
          >
            <div className="bg-blue-500 p-2 rounded-full flex-shrink-0">
              <img src={item.icon} alt={item.name} className="w-5 h-5" />
            </div>
            <div className="ml-2">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {item.name}
              </p>
              <p className="text-gray-900 dark:text-white font-bold text-base">
                {item.value}{" "}
                {item.unit && (
                  <span className="text-sm font-normal">{item.unit}</span>
                )}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
