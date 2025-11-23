import React, { useState, useRef, useEffect } from "react";
import { FiSearch, FiCalendar, FiMoreVertical } from "react-icons/fi";
import { Link } from "react-router-dom";

export default function PrescriptionsList() {
  const [openMenu, setOpenMenu] = useState(null);
  const menuRef = useRef(null);

  // close dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target))
        setOpenMenu(null);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const prescriptions = [
    {
      id: 1,
      patient: "Alberto Ripley",
      patientAvatar: "https://randomuser.me/api/portraits/men/32.jpg",
      doctor: "Dr. Mick Thompson",
      doctorAvatar: "https://randomuser.me/api/portraits/men/45.jpg",
      specialization: "Cardiologist",
      date: "30 Apr 2025",
      medicines: "Paracetamol, Ibuprofen",
      status: "Active",
    },
    {
      id: 2,
      patient: "Susan Babin",
      patientAvatar: "https://randomuser.me/api/portraits/women/65.jpg",
      doctor: "Dr. Sarah Johnson",
      doctorAvatar: "https://randomuser.me/api/portraits/women/70.jpg",
      specialization: "Orthopedic Surgeon",
      date: "15 Apr 2025",
      medicines: "Amoxicillin, Vitamin D",
      status: "Completed",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50  p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
            Prescriptions List
          </h1>
          <span className="text-xs bg-indigo-100 dark:bg-indigo-800 text-indigo-700 dark:text-indigo-200 font-medium px-2 py-1 rounded">
            Total Prescriptions : 320
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md text-gray-700 dark:text-gray-200 text-sm">
            Export ▾
          </button>
          <button className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md text-gray-700 dark:text-gray-200 text-sm">
            <FiCalendar size={16} />
          </button>
          <Link
            to="/Prescriptions"
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md text-sm"
          >
            Add Prescription
          </Link>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="relative w-full sm:w-64">
          <FiSearch className="absolute left-3 top-2.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search"
            className="pl-9 pr-3 py-2 w-full border border-gray-300 dark:border-gray-700 rounded-md text-sm bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200"
          />
        </div>

        <div className="flex items-center gap-2">
          <button className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md text-sm text-gray-700 dark:text-gray-200">
            Filters
          </button>
          <button className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md text-sm text-gray-700 dark:text-gray-200">
            Sort By : Recent ▾
          </button>
        </div>
      </div>

      {/* Prescription Table */}
      <div className="overflow-x-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
        <table className="min-w-full text-sm text-gray-700 dark:text-gray-200">
          <thead className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
            <tr>
              <th className="px-6 py-3 text-left font-medium">Patient</th>
              <th className="px-6 py-3 text-left font-medium">Doctor</th>
              <th className="px-6 py-3 text-left font-medium">Date</th>
              <th className="px-6 py-3 text-left font-medium">Medicines</th>
              <th className="px-6 py-3 text-left font-medium">Status</th>
              <th className="px-6 py-3 text-center font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {prescriptions.map((p) => (
              <tr
                key={p.id}
                className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900"
              >
                {/* Patient */}
                <td className="px-6 py-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={p.patientAvatar}
                      alt={p.patient}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-medium text-gray-900 dark:text-gray-100">
                        {p.patient}
                      </div>
                    </div>
                  </div>
                </td>

                {/* Doctor */}
                <td className="px-6 py-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={p.doctorAvatar}
                      alt={p.doctor}
                      className="w-9 h-9 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-medium text-gray-900 dark:text-gray-100">
                        {p.doctor}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {p.specialization}
                      </div>
                    </div>
                  </div>
                </td>

                {/* Date */}
                <td className="px-6 py-3">{p.date}</td>

                {/* Medicines */}
                <td className="px-6 py-3 text-gray-700 dark:text-gray-300">
                  {p.medicines}
                </td>

                {/* Status */}
                <td className="px-6 py-3">
                  <span
                    className={`px-3 py-1 text-xs font-medium rounded border ${
                      p.status === "Active"
                        ? "border-green-500 text-green-600 bg-green-50 dark:bg-green-900/20"
                        : "border-indigo-500 text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20"
                    }`}
                  >
                    {p.status}
                  </span>
                </td>

                {/* Actions */}
                <td className="px-6 py-3 text-center relative">
                  <button
                    onClick={() => setOpenMenu(openMenu === p.id ? null : p.id)}
                    className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                  >
                    <FiMoreVertical />
                  </button>

                  {openMenu === p.id && (
                    <div
                      ref={menuRef}
                      className="absolute right-6 top-10 w-32 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md shadow-md z-50"
                    >
                      <button className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700">
                        Edit
                      </button>
                      <button className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700">
                        View
                      </button>
                      <button className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-gray-700">
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
