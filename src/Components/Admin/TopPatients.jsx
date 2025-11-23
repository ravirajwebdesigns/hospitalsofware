import React from "react";

const patients = [
  {
    name: "Jesus Adams",
    paid: "$6589",
    appointments: 80,
    img: "https://via.placeholder.com/40", // replace with actual image URL
  },
  {
    name: "Ezra Belcher",
    paid: "$5632",
    appointments: 60,
    img: "https://via.placeholder.com/40",
  },
  {
    name: "Glen Lentz",
    paid: "$4125",
    appointments: 40,
    img: "https://via.placeholder.com/40",
  },
  {
    name: "Bernard Griffith",
    paid: "$3140",
    appointments: 25,
    img: "https://via.placeholder.com/40",
  },
  {
    name: "John Elsass",
    paid: "$2654",
    appointments: 25,
    img: "https://via.placeholder.com/40",
  },
];

const TopPatients = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4 w-full max-w-sm border border-gray-100 dark:border-gray-700">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
          Top 5 User
        </h2>
        <button className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
          View All
        </button>
      </div>

      {/* Patients List */}
      <div className="space-y-4">
        {patients.map((patient, index) => (
          <div
            key={index}
            className="flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors rounded-md p-2"
          >
            <div className="flex items-center space-x-3">
              <img
                src={patient.img}
                alt={patient.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-medium text-gray-800 dark:text-gray-100">
                  {patient.name}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Total Paid :{" "}
                  <span className="font-medium">{patient.paid}</span>
                </p>
              </div>
            </div>

            <button className="border border-blue-500 dark:border-blue-400 text-blue-600 dark:text-blue-400 text-xs px-3 py-1 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900 transition-colors">
              {patient.appointments} Users
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopPatients;
