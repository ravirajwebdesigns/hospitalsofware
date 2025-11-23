import React from "react";

const appointments = [
  {
    doctor: "Dr. Mick Thompson",
    specialty: "Cardiologist",
    date: "27 May 2025 - 09:30 AM",
    fees: "$400",
    mode: "Online",
    status: "Checked Out",
    badgeColor: "bg-green-500",
    img: "/assets/img/doctors/doctor-01.jpg",
  },
  {
    doctor: "Dr. Sarah Johnson",
    specialty: "Orthopedic Surgeon",
    date: "26 May 2025 - 10:15 AM",
    fees: "$370",
    mode: "Online",
    status: "Checked In",
    badgeColor: "bg-yellow-500",
    img: "/assets/img/doctors/doctor-09.jpg",
  },
  {
    doctor: "Dr. Emily Carter",
    specialty: "Pediatrician",
    date: "25 May 2025 - 02:40 PM",
    fees: "$450",
    mode: "In-Person",
    status: "Cancelled",
    badgeColor: "bg-red-500",
    img: "/assets/img/doctors/doctor-03.jpg",
  },
  {
    doctor: "Dr. David Lee",
    specialty: "Gynecologist",
    date: "24 May 2025 - 11:30 AM",
    fees: "$310",
    mode: "In-Person",
    status: "Scheduled",
    badgeColor: "bg-blue-500",
    img: "/assets/img/doctors/doctor-04.jpg",
  },
  {
    doctor: "Dr. Anna Kim",
    specialty: "Psychiatrist",
    date: "23 May 2025 - 04:10 PM",
    fees: "$400",
    mode: "Online",
    status: "Scheduled",
    badgeColor: "bg-blue-500",
    img: "/assets/img/doctors/doctor-05.jpg",
  },
];

export default function RecentAppointments() {
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg rounded-lg mb-6">
      <div className="border-b border-gray-200 dark:border-gray-700 px-5 py-3 flex items-center justify-between">
        <h5 className="font-semibold text-gray-800 dark:text-gray-100">
          Recent Appointments
        </h5>
        <button className="text-sm border border-gray-300 dark:border-gray-600 rounded-md px-3 py-1 text-gray-700 dark:text-gray-300">
          Weekly ▾
        </button>
      </div>

      <div className="p-5 overflow-x-auto">
        <table className="min-w-full text-sm border-collapse">
          <thead className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
            <tr>
              <th className="py-2 px-3 text-left">Name & Designation</th>
              <th className="py-2 px-3 text-left">Date & Time</th>
              <th className="py-2 px-3 text-left">Consultation Fees</th>
              <th className="py-2 px-3 text-left">Mode</th>
              <th className="py-2 px-3 text-left">Status</th>
              <th className="py-2 px-3"></th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appointment, i) => (
              <tr
                key={i}
                className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
              >
                <td className="py-3 px-3 flex items-center">
                  <img
                    src={appointment.img}
                    alt={appointment.doctor}
                    className="w-10 h-10 rounded-full mr-3"
                  />
                  <div>
                    <h6 className="font-semibold text-gray-800 dark:text-gray-100">
                      {appointment.doctor}
                    </h6>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {appointment.specialty}
                    </p>
                  </div>
                </td>
                <td className="py-3 px-3">{appointment.date}</td>
                <td className="py-3 px-3 font-semibold">{appointment.fees}</td>
                <td className="py-3 px-3">{appointment.mode}</td>
                <td className="py-3 px-3">
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded text-white ${appointment.badgeColor}`}
                  >
                    {appointment.status}
                  </span>
                </td>
                <td className="py-3 px-3 flex gap-2">
                  <button className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400">
                    <i className="ti ti-calendar-plus text-sm"></i>
                  </button>
                  <button className="p-2 bg-gray-300 hover:bg-gray-400 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400">
                    <i className="ti ti-dots-vertical text-sm"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
