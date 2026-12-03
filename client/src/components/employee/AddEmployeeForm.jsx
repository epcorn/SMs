function EmployeeDetailForm() {
  return (
    <div className="max-w-4xl mx-auto bg-white text-black p-3 border border-gray-400 overflow-auto print:max-w-none print:w-full print:border-0 print:p-0 print:overflow-visible">
      {/* Header */}
      <div className="flex items-center justify-between border-b-2 border-gray-800 pb-3 mb-5">
        <div>
          <h3 className="font-bold text-2xl tracking-tight">
            Employee Details Form
          </h3>
          <p className="text-xs text-gray-600">Official Personnel Record</p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="px-3 py-1.5 text-sm font-medium border border-gray-700 rounded hover:bg-gray-100 print:hidden"
        >
          Print Form
        </button>
      </div>

      {/* 1. Personal Information */}
      <section className="mb-5 bg-gray-100 p-3 rounded border border-gray-300">
        <h4 className="text-base font-bold uppercase tracking-wider py-1 mb-3 border-b border-gray-300">
          1. Personal Information
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 print-grid-3 gap-x-4 gap-y-2 text-sm">
          <p className="border-b border-dotted border-gray-300 pb-1">
            <strong>First Name: </strong>
            <span></span>
          </p>
          <p className="border-b border-dotted border-gray-300 pb-1">
            <strong>Middle Name: </strong>
            <span></span>
          </p>
          <p className="border-b border-dotted border-gray-300 pb-1">
            <strong>Last Name: </strong>
            <span></span>
          </p>
          <p className="border-b border-dotted border-gray-300 pb-1">
            <strong>Email: </strong>
            <span></span>
          </p>
          <p className="border-b border-dotted border-gray-300 pb-1">
            <strong>Phone: </strong>
            <span></span>
          </p>
          <p className="border-b border-dotted border-gray-300 pb-1">
            <strong>Role: </strong>
            <span></span>
          </p>
          <p className="border-b border-dotted border-gray-300 pb-1">
            <strong>Gender: </strong>
            <span></span>
          </p>
          <p className="border-b border-dotted border-gray-300 pb-1">
            <strong>DOB: </strong>
            <span></span>
          </p>
          <p className="border-b border-dotted border-gray-300 pb-1">
            <strong>Age: </strong>
            <span></span>
          </p>
          <p className="border-b border-dotted border-gray-300 pb-1">
            <strong>Religion: </strong>
            <span></span>
          </p>
          <p className="border-b border-dotted border-gray-300 pb-1">
            <strong>Blood Group: </strong>
            <span></span>
          </p>
          <p className="border-b border-dotted border-gray-300 pb-1">
            <strong>Police Verification: </strong>
            <span>Done : Not Done</span>
          </p>
        </div>
      </section>

      {/* 2. Professional Information */}
      <section className="mb-5 bg-gray-100 p-3 rounded border border-gray-300">
        <h4 className="text-base font-bold uppercase tracking-wider py-1 mb-3 border-b border-gray-300">
          2. Professional Information
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 print-grid-3 gap-3 text-sm">
          <p>
            <strong>Joining Date: </strong>
            <span></span>
          </p>
          <p>
            <strong>Site: </strong>
            <span></span>
          </p>
          <p>
            <strong>User Type: </strong>
            <span></span>
          </p>
          <p>
            <strong>Department: </strong>
            <span></span>
          </p>
          <p className="sm:col-span-2">
            <strong>Resume / CV: </strong>
            <span></span>
          </p>
        </div>
      </section>

      {/* 3. Address Details */}
      <section className="mb-5 bg-gray-100 p-3 rounded border border-gray-300">
        <h4 className="text-base font-bold uppercase tracking-wider py-1 mb-3 border-b border-gray-300">
          3. Address Details
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 print-grid-2 gap-4 text-sm">
          <div className="border border-gray-300 p-3 bg-white">
            <strong className="block mb-1">Present Address</strong>
            <div className="h-24"></div>
          </div>
          <div className="border border-gray-300 p-3 bg-white">
            <strong className="block mb-1">Permanent Address</strong>
            <div className="h-24"></div>
          </div>
        </div>
      </section>

      {/* 4. Government Identification */}
      <section className="mb-5 bg-gray-100 p-3 rounded border border-gray-300">
        <h4 className="text-base font-bold uppercase tracking-wider py-1 mb-3 border-b border-gray-300">
          4. Government Identification
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 print-grid-3 gap-3 text-sm bg-white border border-gray-300 p-3">
          <p>
            <strong>ID Card 1: </strong>
            <span></span>
          </p>
          <p>
            <strong>PAN Card: </strong>
            <span></span>
          </p>
          <p>
            <strong>Voter ID: </strong>
            <span></span>
          </p>
        </div>
      </section>

      {/* 5. Educational Details (Last section included in print) */}
      <section className="mb-5 bg-gray-100 p-3 rounded border border-gray-300">
        <h4 className="text-base font-bold uppercase tracking-wider py-1 mb-3 border-b border-gray-300">
          5. Educational Details
        </h4>
        <div className="overflow-x-auto print:overflow-visible bg-white">
          <table className="table w-full border border-gray-400 text-sm">
            <thead className="bg-gray-300 text-left">
              <tr>
                <th className="p-2 border-r border-gray-400">Degree</th>
                <th className="p-2 border-r border-gray-400">Year</th>
                <th className="p-2 border-r border-gray-400">Institute</th>
                <th className="p-2 border-r border-gray-400">Grade</th>
                <th className="p-2 print:hidden">Certificate</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-300 break-inside-avoid h-10">
                <td className="p-2 border-r border-gray-300"></td>
                <td className="p-2 border-r border-gray-300"></td>
                <td className="p-2 border-r border-gray-300"></td>
                <td className="p-2 border-r border-gray-300"></td>
                <td className="p-2 print:hidden"></td>
              </tr>
              <tr className="border-b border-gray-300 break-inside-avoid h-10">
                <td className="p-2 border-r border-gray-300"></td>
                <td className="p-2 border-r border-gray-300"></td>
                <td className="p-2 border-r border-gray-300"></td>
                <td className="p-2 border-r border-gray-300"></td>
                <td className="p-2 print:hidden"></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Sections 6-10 hidden during print so printing stops at Educational Details */}
      <div className="print:hidden">
        {/* ...your sections 6 through 10... */}
      </div>
    </div>
  );
}

export default EmployeeDetailForm;