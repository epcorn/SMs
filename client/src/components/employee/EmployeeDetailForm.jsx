import '@/App.css'

function EmployeeDetailForm() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="employee-print-sheet max-w-4xl mx-auto bg-white text-black p-3 border border-gray-400 overflow-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b-2 border-gray-800 pb-3 mb-5">
        <div>
          <h3 className="font-bold text-2xl tracking-tight white">
            Employee Details Form
          </h3>
          <p className="text-xs text-gray-600">Official Personnel Record</p>
        </div>
        <button
          type="button"
          onClick={handlePrint}
          className="no-print px-3 py-1.5 text-sm font-medium border border-gray-700 rounded hover:bg-gray-100"
        >
          Print Form
        </button>
      </div>

      {/* 1. Personal Information */}
      <section className="mb-5 bg-gray-100 p-3 rounded border border-gray-300">
        <h4 className="text-base font-bold uppercase tracking-wider py-1 mb-3 border-b border-gray-300">
          1. Personal Information
        </h4>
        <div className="print-grid-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-2 text-sm">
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
        <div className="print-grid-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-sm">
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
        <div className="print-grid-2 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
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
        <div className="print-grid-3 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm bg-white border border-gray-300 p-3">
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
        <div className="bg-white">
          <table className="table w-full border border-gray-400 text-sm">
            <thead className="bg-gray-300 text-left">
              <tr>
                <th className="p-2 border-r border-gray-400">Degree</th>
                <th className="p-2 border-r border-gray-400">Year</th>
                <th className="p-2 border-r border-gray-400">Institute</th>
                <th className="p-2 border-r border-gray-400">Grade</th>
                <th className="p-2 no-print">Certificate</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-300 h-10">
                <td className="p-2 border-r border-gray-300"></td>
                <td className="p-2 border-r border-gray-300"></td>
                <td className="p-2 border-r border-gray-300"></td>
                <td className="p-2 border-r border-gray-300"></td>
                <td className="p-2 no-print"></td>
              </tr>
              <tr className="border-b border-gray-300 h-10">
                <td className="p-2 border-r border-gray-300"></td>
                <td className="p-2 border-r border-gray-300"></td>
                <td className="p-2 border-r border-gray-300"></td>
                <td className="p-2 border-r border-gray-300"></td>
                <td className="p-2 no-print"></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Sections 6-10 hidden during print so printing stops at Educational Details */}
      <div className="no-print">
        {/* 6. Certificate Details */}
        <section className="mb-5 bg-gray-100 p-3 rounded border border-gray-300">
          <h4 className="text-base font-bold uppercase tracking-wider py-1 mb-3 border-b border-gray-300">
            6. Certificate Details
          </h4>
          <div className="bg-white">
            <table className="table w-full border border-gray-400 text-sm">
              <thead className="bg-gray-300 text-left">
                <tr>
                  <th className="p-2 border-r border-gray-400">
                    Document Name
                  </th>
                  <th className="p-2 border-r border-gray-400">
                    Document Number
                  </th>
                  <th className="p-2">File</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-300 h-10">
                  <td className="p-2 border-r border-gray-300"></td>
                  <td className="p-2 border-r border-gray-300"></td>
                  <td className="p-2"></td>
                </tr>
                <tr className="border-b border-gray-300 h-10">
                  <td className="p-2 border-r border-gray-300"></td>
                  <td className="p-2 border-r border-gray-300"></td>
                  <td className="p-2"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 7. Family Details */}
        <section className="mb-5 bg-gray-100 p-3 rounded border border-gray-300">
          <h4 className="text-base font-bold uppercase tracking-wider py-1 mb-3 border-b border-gray-300">
            7. Family Details
          </h4>
          <div className="bg-white">
            <table className="table w-full border border-gray-400 text-sm">
              <thead className="bg-gray-300 text-left">
                <tr>
                  <th className="p-2 border-r border-gray-400 max-w-12">
                    Emergency
                  </th>
                  <th className="p-2 border-r border-gray-400 max-w-12">
                    Relation
                  </th>
                  <th className="p-2 border-r border-gray-400">Name</th>
                  <th className="p-2 border-r border-gray-400">Email</th>
                  <th className="p-2">Phone</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-300 h-10">
                  <td className="p-2 border-r border-gray-300 max-w-12">
                    Yes / No
                  </td>
                  <td className="p-2 border-r border-gray-300 max-w-12"></td>
                  <td className="p-2 border-r border-gray-300"></td>
                  <td className="p-2 border-r border-gray-300"></td>
                  <td className="p-2"></td>
                </tr>
                <tr className="border-b border-gray-300 h-10">
                  <td className="p-2 border-r border-gray-300 max-w-12">
                    Yes / No
                  </td>
                  <td className="p-2 border-r border-gray-300 max-w-12"></td>
                  <td className="p-2 border-r border-gray-300"></td>
                  <td className="p-2 border-r border-gray-300"></td>
                  <td className="p-2"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 8. Bank Details */}
        <section className="mb-5 bg-gray-100 p-3 rounded border border-gray-300">
          <h4 className="text-base font-bold uppercase tracking-wider py-1 mb-3 border-b border-gray-300">
            8. Bank Details
          </h4>
          <div className="bg-white">
            <table className="table w-full border border-gray-400 text-sm">
              <thead className="bg-gray-300 text-left">
                <tr>
                  <th className="p-2 border-r border-gray-400">
                    Account Holder
                  </th>
                  <th className="p-2 border-r border-gray-400">
                    Account Number
                  </th>
                  <th className="p-2">IFSC Code</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-300 h-10">
                  <td className="p-2 border-r border-gray-300"></td>
                  <td className="p-2 border-r border-gray-300"></td>
                  <td className="p-2"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 9. Salary Information & Allowances */}
        <section className="mb-5 bg-gray-100 p-3 rounded border border-gray-300">
          <h4 className="text-base font-bold uppercase tracking-wider py-1 mb-3 border-b border-gray-300">
            9. Salary Information
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-3 text-sm bg-white border border-gray-300 p-3 mb-3 *:h-10">
            <p>
              <strong>Current Salary: </strong>
              <span></span>
            </p>
            <p>
              <strong>Basic Salary: </strong>
              <span></span>
            </p>
            <p>
              <strong>PT: </strong>
              <span></span>
            </p>
            <p>
              <strong>ESIC: </strong>
              <span></span>
            </p>
            <p>
              <strong>UAN: </strong>
              <span></span>
            </p>
          </div>

          <div className="bg-white border border-gray-300 p-3 text-sm">
            <strong className="block mb-2">Allowances</strong>
            <div>
              <p className="border p-2 rounded h-20 w-full"></p>
            </div>
          </div>
        </section>

        {/* 10. Other Questions */}
        <section className="bg-gray-100 p-3 rounded border border-gray-300">
          <h4 className="text-base font-bold uppercase tracking-wider py-1 mb-3 border-b border-gray-300">
            10. Other Questions
          </h4>
          <div className="space-y-2 text-sm bg-white border border-gray-300 p-3">
            <p>
              <strong>1. Hospitalised Previously:</strong> <span>Yes / No</span>
            </p>
            <p>
              <strong>2. Physically Disabled:</strong> <span>Yes / No</span>
            </p>
            <p>
              <strong>3. Political Connection:</strong> <span>Yes / No</span>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default EmployeeDetailForm;