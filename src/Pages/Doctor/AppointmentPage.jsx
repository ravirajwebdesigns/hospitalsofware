import React, { useState, useRef, useEffect } from "react";
import { FiCalendar, FiSearch, FiMoreVertical } from "react-icons/fi";

export default function AppointmentPage() {
  const [activeView, setActiveView] = useState(null); // "add" | "edit" | "view" | "delete"
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [openMenu, setOpenMenu] = useState(null); // track which row menu is open

  const menuRef = useRef(null);

  // Close menu on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const appointments = [
    {
      id: "AP234354",
      name: "Alberto Ripley",
      phone: "+1 56556 54565",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      date: "30 Apr 2025",
      time: "09:30 AM",
      mode: "In-person",
      status: "Checked Out",
    },
    {
      id: "AP987612",
      name: "Susan Babin",
      phone: "+1 66568 95654",
      avatar: "https://randomuser.me/api/portraits/women/65.jpg",
      date: "15 Apr 2025",
      time: "11:20 AM",
      mode: "Online",
      status: "Checked In",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50  p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
          Appointment
        </h1>

        <div className="flex flex-wrap items-center gap-2">
          <button className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md text-gray-700 dark:text-gray-200 flex items-center gap-2 text-sm">
            Export
          </button>
          <button className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md text-gray-700 dark:text-gray-200 text-sm">
            <FiCalendar size={16} />
          </button>
          <button
            onClick={() => setActiveView("add")}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md text-sm"
          >
            + New Appointment
          </button>
        </div>
      </div>

      {/* Filters Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-2">
          <div className="relative">
            <FiSearch className="absolute left-3 top-2.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search"
              className="pl-9 pr-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md text-sm bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200"
            />
          </div>
          <div className="flex items-center border border-gray-300 dark:border-gray-700 rounded-md px-3 py-2 gap-2 text-sm text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800">
            <FiCalendar size={16} />
            <span>11/06/2025 - 11/12/2025</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md text-sm text-gray-700 dark:text-gray-200">
            Filters
          </button>
          <button className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md text-sm text-gray-700 dark:text-gray-200">
            Sort By: Recent ▾
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
        <table className="min-w-full text-sm text-gray-700 dark:text-gray-200">
          <thead className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
            <tr>
              <th className="px-6 py-3 text-left font-medium">Date & Time</th>
              <th className="px-6 py-3 text-left font-medium">Patient</th>
              <th className="px-6 py-3 text-left font-medium">Mode</th>
              <th className="px-6 py-3 text-left font-medium">Status</th>
              <th className="px-6 py-3 text-center font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a, idx) => (
              <tr
                key={idx}
                className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900"
              >
                <td className="px-6 py-3">
                  {a.date} - {a.time}
                </td>
                <td className="px-6 py-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={a.avatar}
                      alt={a.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-medium text-gray-800 dark:text-gray-100">
                        {a.name}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {a.phone}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-3">{a.mode}</td>
                <td className="px-6 py-3">
                  <span
                    className={`px-3 py-1 text-xs font-medium rounded-md ${
                      a.status === "Checked In"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-indigo-100 text-indigo-700"
                    }`}
                  >
                    {a.status}
                  </span>
                </td>
                <td className="px-6 py-3 text-center relative">
                  <button
                    onClick={() => setOpenMenu(openMenu === idx ? null : idx)}
                    className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                  >
                    <FiMoreVertical />
                  </button>

                  {/* Dropdown Menu */}
                  {openMenu === idx && (
                    <div
                      ref={menuRef}
                      className="absolute right-6 top-10 w-32 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md shadow-md z-50"
                    >
                      <button
                        onClick={() => {
                          setSelectedAppointment(a);
                          setActiveView("edit");
                          setOpenMenu(null);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => {
                          setSelectedAppointment(a);
                          setActiveView("view");
                          setOpenMenu(null);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        View
                      </button>
                      <button
                        onClick={() => {
                          setSelectedAppointment(a);
                          setActiveView("delete");
                          setOpenMenu(null);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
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

      {/* Example Add Drawer */}
      {activeView === "add" && (
        <div className="fixed top-0 right-0 w-full sm:w-[420px] h-full bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 shadow-xl z-50 flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
              New Appointment
            </h2>
            <button
              onClick={() => setActiveView(null)}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          <div className="p-4 text-gray-700 dark:text-gray-200 flex-1 overflow-y-auto">
            <p className="text-sm">Add appointment form fields here...</p>
          </div>
          <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex justify-end">
            <button
              onClick={() => setActiveView(null)}
              className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm"
            >
              Save Appointment
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
