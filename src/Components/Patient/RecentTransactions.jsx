import React from "react";

const transactions = [
  {
    doctor: "Dr. John Smith",
    specialty: "Neurosurgeon",
    img: "/assets/img/doctors/doctor-06.jpg",
    fees: "$450",
    status: "Success",
  },
  {
    doctor: "Dr. Lisa White",
    specialty: "Oncologist",
    img: "/assets/img/doctors/doctor-07.jpg",
    fees: "$350",
    status: "Success",
  },
  {
    doctor: "Dr. Patricia Brown",
    specialty: "Pulmonologist",
    img: "/assets/img/doctors/doctor-08.jpg",
    fees: "$400",
    status: "Failed",
  },
  {
    doctor: "Dr. Rachel Green",
    specialty: "Urologist",
    img: "/assets/img/doctors/doctor-09.jpg",
    fees: "$550",
    status: "Success",
  },
  {
    doctor: "Dr. Michael Smith",
    specialty: "Cardiologist",
    img: "/assets/img/doctors/doctor-10.jpg",
    fees: "$600",
    status: "Success",
  },
];

export default function RecentTransactions() {
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm rounded-lg">
      <div className="border-b border-gray-200 dark:border-gray-700 px-5 py-3 flex items-center justify-between">
        <h5 className="font-semibold text-gray-800 dark:text-gray-100">
          Recent Transactions
        </h5>
        <button className="text-sm border border-gray-300 dark:border-gray-600 rounded-md px-3 py-1">
          Weekly ▾
        </button>
      </div>
      <div className="p-5 overflow-x-auto">
        <table className="min-w-full text-sm text-left border-collapse">
          <tbody>
            {transactions.map((t, i) => (
              <tr
                key={i}
                className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <td className="py-2">
                  <div className="flex items-center">
                    <img
                      src={t.img}
                      alt={t.doctor}
                      className="w-10 h-10 rounded-full mr-2"
                    />
                    <div>
                      <h6 className="font-semibold">{t.doctor}</h6>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {t.specialty}
                      </p>
                    </div>
                  </div>
                </td>
                <td>
                  <h6 className="font-semibold text-gray-900 dark:text-white">
                    Consultation Fees
                  </h6>
                  <p className="text-xs">{t.fees}</p>
                </td>
                <td className="text-right">
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded border ${
                      t.status === "Success"
                        ? "border-green-500 text-green-600 bg-green-50 dark:bg-green-900/30"
                        : "border-red-500 text-red-600 bg-red-50 dark:bg-red-900/30"
                    }`}
                  >
                    {t.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
