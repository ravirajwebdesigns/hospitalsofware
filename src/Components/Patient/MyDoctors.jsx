import React from "react";

const doctors = [
  {
    name: "Dr. Mick Thompson",
    specialty: "Cardiologist",
    img: "/assets/img/doctors/doctor-01.jpg",
    bookings: 20,
  },
  {
    name: "Dr. Sarah Johnson",
    specialty: "Orthopedic Surgeon",
    img: "/assets/img/doctors/doctor-02.jpg",
    bookings: 15,
  },
  {
    name: "Dr. Emily Carter",
    specialty: "Pediatrician",
    img: "/assets/img/doctors/doctor-03.jpg",
    bookings: 12,
  },
  {
    name: "Dr. David Lee",
    specialty: "Gynecologist",
    img: "/assets/img/doctors/doctor-04.jpg",
    bookings: 8,
  },
  {
    name: "Dr. Anna Kim",
    specialty: "Psychiatrist",
    img: "/assets/img/doctors/doctor-05.jpg",
    bookings: 6,
  },
];

export default function MyDoctors() {
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm rounded-lg flex flex-col">
      <div className="border-b border-gray-200 dark:border-gray-700 px-5 py-3">
        <h5 className="font-semibold text-gray-800 dark:text-gray-100">
          My Doctors
        </h5>
      </div>
      <div className="p-5 space-y-4">
        {doctors.map((doc, i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="flex items-center">
              <img
                src={doc.img}
                alt={doc.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="ml-2">
                <h6 className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                  {doc.name}
                </h6>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {doc.specialty}
                </p>
              </div>
            </div>
            <span className="text-xs border border-red-500 text-red-600 rounded-md px-2 py-0.5">
              {doc.bookings} Bookings
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
