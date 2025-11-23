import { FiUpload, FiCalendar } from "react-icons/fi";
import { Link } from "react-router-dom";

export default function Prescriptions() {
  return (
    <div className="min-h-screen bg-gray-50  p-6 text-gray-800 dark:text-gray-100">
      <div className="max-w-6xl mx-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold mb-6">Prescriptions</h2>

        {/* Prescription Information */}
        <section className="border-b border-gray-200 dark:border-gray-700 pb-6 mb-6">
          <h3 className="text-lg font-semibold mb-4">
            Prescription Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Prescription Upload */}
            <div className="md:col-span-2 flex flex-col items-start gap-3">
              <label className="text-sm font-medium">Prescription File</label>
              <div className="relative w-28 h-28 rounded-md bg-gray-100 dark:bg-gray-700 flex items-center justify-center border border-gray-300 dark:border-gray-600 overflow-hidden">
                <FiUpload className="text-gray-500 text-xl" />
                <input
                  type="file"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>
            </div>

            <Input label="Prescription ID" required placeholder="PR000245" />
            <Input label="Patient Name" required placeholder="John Carter" />
            <Input
              label="Doctor Name"
              required
              placeholder="Dr. Emily Watson"
            />
            <Input
              label="Contact Number"
              required
              placeholder="(201) 555-0123"
            />
            <Input
              label="Date"
              required
              placeholder="dd/mm/yyyy"
              icon={<FiCalendar />}
            />
            <Select
              label="Status"
              required
              options={["Active", "Completed", "Pending", "Cancelled"]}
            />
          </div>
        </section>

        {/* Medication Information */}
        <section>
          <h3 className="text-lg font-semibold mb-4">Medication Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Medicine Name" required placeholder="Paracetamol" />
            <Input label="Dosage" required placeholder="500 mg" />
            <Input label="Frequency" required placeholder="Twice a day" />
            <Input label="Duration" required placeholder="5 days" />
            <Select
              label="Route of Administration"
              required
              options={["Oral", "Injection", "Topical", "Inhalation"]}
            />
            <Input label="Notes" placeholder="Take after meals" />
          </div>
        </section>

        {/* Buttons */}
        <div className="flex justify-end mt-8 gap-3">
          <Link
            to="/PrescriptionsList"
            className="px-4 py-2 border rounded-md text-sm border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300"
          >
            Cancel
          </Link>
          <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md text-sm">
            Add Prescription
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------- Reusable Components -------------------- */
function Input({ label, required, placeholder, icon }) {
  return (
    <div>
      <label className="block mb-1 text-sm font-medium">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        <input
          type="text"
          placeholder={placeholder}
          className="w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 text-sm bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:ring-1 focus:ring-indigo-500 outline-none"
        />
        {icon && (
          <span className="absolute right-3 top-2.5 text-gray-400">{icon}</span>
        )}
      </div>
    </div>
  );
}

function Select({ label, required, options }) {
  return (
    <div>
      <label className="block mb-1 text-sm font-medium">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <select className="w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 text-sm bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:ring-1 focus:ring-indigo-500 outline-none">
        <option value="">Select</option>
        {options.map((opt, i) => (
          <option key={i} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
