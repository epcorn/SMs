import { dateFormat } from '@/utils/helperfn';
import { differenceInYears } from 'date-fns';
import { Download } from 'lucide-react';
const defaultPhoto =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRE90TDdHxK9BwLoldB7X6SHDKEUKsMOfsaIsLb2ghnqg&s";

const PaperField = ({ label, value, className = "" }) => (
  <div className={`flex items-baseline gap-2 border-b border-dotted border-gray-400 pb-1.5 text-sm ${className}`}>
    <span className="font-semibold text-gray-700 shrink-0">{label}:</span>
    <span className="text-gray-900 break-all">{value || ""}</span>
  </div>
);

const PaperSection = ({ title, children }) => (
  <section className="mb-6">
    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-800 bg-gray-100 px-2.5 py-1.5 border border-gray-300 mb-3">
      {title}
    </h3>
    {children}
  </section>
);

export function EmpDetails({ user = {}, setToggle }) {
  const familyList =
    user?.familyDetails?.filter((f) => f?.name || f?.relation || f?.phone) || [];

  const bankList =
    user?.bankDetails?.filter((b) => b?.name || b?.number || b?.IFSC) || [];

  const medicalList =
    user?.medicalDetails?.filter((m) => m?.name || m?.number || m?.file) || [];

  const present = user?.address?.present || {};
  const permanent = user?.address?.permanent || {};
  const govtIds = user?.govtIds || {};
  const salary = user?.salaryDetails || {};

  const languages = user?.languages || []
  const addressText = (address) =>
    [
      address?.l1,
      address?.l2,
      address?.l3,
      address?.city,
      address?.state,
      address?.pincode,
    ]
      .filter(Boolean)
      .join(", ");

  const fullName = [user?.firstname, user?.middlename, user?.lastname]
    .filter(Boolean)
    .join(" ");

  const age = user?.dob
    ? `${differenceInYears(new Date(), new Date(user.dob))} Years`
    : "";
  console.log(user)
  return (
    <div className="max-w-4xl mx-auto bg-white text-gray-900 border border-gray-400 py-6 md:py-8 px-3">
      {/* Header */}
      <div className="flex items-start justify-between border-b-2 border-gray-800 pb-4 mb-6">
        <div>
          <h2 className="text-xl font-bold uppercase tracking-wide">
            Employee Details Form
          </h2>
          <p className="text-xs text-gray-600 mt-0.5">
            Personal, Identification, Address &amp; Record Sheet
          </p>
        </div>
        <div className="text-right text-xs text-gray-700 space-y-1">
          <p>
            <strong>Status:</strong> {user?.active ? "Active" : "Inactive"}
          </p>
          <p>
            <strong>Added On:</strong> {user?.createdAt ? dateFormat(user.createdAt)?.date : ""}
          </p>
        </div>
      </div>

      {/* Profile Summary + Photo */}
      <div className="flex flex-col sm:flex-row justify-between items-start gap-6 mb-6">
        <img
          src={user?.photo || defaultPhoto}
          alt="Employee"
          className="w-38 h-46 border border-gray-500 object-cover object-center shrink-0"
        />
        <div className="grid grid-cols-1 gap-x-6 gap-y-3 flex-1 w-full px-2">
          <PaperField label="Full Name" value={fullName} />
          <PaperField label="Email" value={user?.email} />
          <PaperField label="Allocated Site" value={user?.site?.name} />
          <PaperField
            label="Joining Date"
            value={user?.joiningDate ? dateFormat(user.joiningDate)?.date : ""}
          />
          <PaperField label="User Type" value={user?.userType} />
        </div>

      </div>

      {/* 1. Personal Information */}
      <PaperSection title="1. Personal Information">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-3 px-2">
          <PaperField label="First Name" value={user?.firstname} />
          <PaperField label="Middle Name" value={user?.middlename} />
          <PaperField label="Last Name" value={user?.lastname} />
          <PaperField label="Religion" value={user?.religion} />
          <PaperField
            label="Date of Birth"
            value={user?.dob ? dateFormat(user.dob)?.date : ""}
          />
          <PaperField label="Age" value={age} />
          <PaperField label="Blood Group" value={user?.bloodGroup} />
          <PaperField
            label="Police Verification"
            value={user?.policeVerification === "done" ? "Done" : "Not Done"}
          />
          <PaperField label="Weight" value={user?.height} />
          <PaperField label="Height" value={user?.weight} />
        </div>
      </PaperSection>

      {/* 2. Government Identification */}
      <PaperSection title="2. Government Identification">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-3 px-2">
          <PaperField
            label="Aadhaar No."
            value={govtIds?.adhaar_number ? govtIds?.adhaar_number : ""}
          />
          <PaperField
            label="PAN No."
            value={govtIds?.pan_number?.toUpperCase()}
          />
          <PaperField label="Voter ID No." value={govtIds?.voter_number} />
        </div>
      </PaperSection>

      {/* 3. Address Details */}
      <PaperSection title="3. Address Details">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border border-gray-300 p-3 min-h-20 text-sm">
            <p className="font-semibold text-gray-700 mb-1 underline">Present Address</p>
            <PaperField label={'Line1'} value={present?.l1} />
            <PaperField label={'Line2'} value={present?.l2} />
            <PaperField label={'Line3'} value={present?.l3} />
            <PaperField label={'State'} value={present?.state} />
            <PaperField label={'City'} value={present?.city} />
            <PaperField label={'Pincode'} value={present?.pincode} />
          </div>
          <div className="border border-gray-300 p-3 min-h-20 text-sm">
            <p className="font-semibold text-gray-700 mb-1 underline">Permanent Address</p>
            <PaperField label={'Line1'} value={permanent?.l1} />
            <PaperField label={'Line2'} value={permanent?.l2} />
            <PaperField label={'Line3'} value={permanent?.l3} />
            <PaperField label={'State'} value={permanent?.state} />
            <PaperField label={'City'} value={permanent?.city} />
            <PaperField label={'Pincode'} value={permanent?.pincode} />

          </div>
        </div>
      </PaperSection>

      {/* 4. Salary Details */}
      <PaperSection title="4. Salary Details">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-3 px-2">
          <PaperField
            label="Current Salary"
            value={salary?.currentSalary ? `₹ ${salary.currentSalary}` : ""}
          />
          <PaperField
            label="Basic Pay"
            value={salary?.basicPay ? `₹ ${salary.basicPay}` : ""}
          />
          <PaperField
            label="PT"
            value={salary?.PT ? `₹ ${salary.PT}` : ""}
          />
          <PaperField
            label="ESIC"
            value={salary?.ESIC ? `₹ ${salary.ESIC}` : ""}
          />
          <PaperField label="UAN No." value={salary?.UAN} />
        </div>
        <table className='w-full text-sm border-collapse border border-gray-400'>
          <thead className='bg-gray-300 **:p-2'>
            <tr>
              <th>Allowance Name</th>
              <th>Allowance Amount</th>
            </tr>
          </thead>
          <tbody className='**:p-2'>
            {salary?.allowance?.length > 0 && salary?.allowance?.map(al => (
              <tr key={al.id}>
                <th>{al.name}</th>
                <th>{al.amount}</th>
              </tr>
            ))}
          </tbody>
        </table>
      </PaperSection>

      {/* 5. Certificates */}
      <PaperSection title="5. Certificates">
        <table className="w-full text-sm border-collapse border border-gray-400">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-2 border border-gray-400">Certificate Name</th>
              <th className="p-2 border border-gray-400">Registration No.</th>
              <th className="p-2 border border-gray-400">File</th>
            </tr>
          </thead>
          <tbody>
            {medicalList.length > 0 ? (
              medicalList.map((med, index) => (
                <tr key={med?._id || index}>
                  <td className="p-2 border border-gray-400">{med?.name || ""}</td>
                  <td className="p-2 border border-gray-400">{med?.number || ""}</td>
                  <td className="p-2 border border-gray-400">
                    {med?.file ? (
                      <a
                        href={med.file}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-gray-800"
                      >
                        View
                      </a>
                    ) : (
                      ""
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="p-2.5 border border-gray-400 text-gray-500">
                  No certificates recorded.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </PaperSection>

      {/* 6. Family Details */}
      <PaperSection title="6. Family Details">
        <table className="table border">
          <thead>
            <tr className="bg-gray-300 *:first:rounded-tl-lg *:last:rounded-tr-lg">
              <th>Name</th>
              <th>Relation</th>
              <th>Phone</th>
              <th>Emergency</th>
            </tr>
          </thead>
          <tbody>
            {familyList.length > 0 ? (
              familyList.map((fam, index) => (
                <tr key={fam?._id || index}>
                  <td>{fam?.name || ""}</td>
                  <td>{fam?.relation || ""}</td>
                  <td>{fam?.phone || ""}</td>
                  <td>
                    {fam?.emergency ? "Yes" : "No"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="p-2.5 border border-gray-400 text-gray-500">
                  No family details recorded.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </PaperSection>

      {/* 7. Bank Details */}
      <PaperSection title="7. Bank Details">
        <table className="table border">
          <thead>
            <tr className="bg-gray-300 *:first:rounded-tl-lg *:last:rounded-tr-lg text-left">
              <th>Account Holder</th>
              <th>Account Number</th>
              <th>IFSC Code</th>
            </tr>
          </thead>
          <tbody>
            {bankList.length > 0 ? (
              bankList.map((bank, index) => (
                <tr key={bank?._id || index}>
                  <td>{bank?.name || ""}</td>
                  <td>{bank?.number || ""}</td>
                  <td>{bank?.IFSC || ""}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="p-2.5 border border-gray-400 text-gray-500">
                  No bank details recorded.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </PaperSection>

      <PaperSection title={'Languages Known'}>
        <table className='table w-full border'>
          <thead>
            <tr className='bg-gray-300 *:first:rounded-tl-lg *:last:rounded-tr-lg text-left'>
              <th>Name</th>
              <th>Read</th>
              <th>Write</th>
              <th>Speak</th>
            </tr>
          </thead>
          <tbody>
            {languages?.map(lg => (
              <tr>
                <td>{lg.name}</td>
                <td>{lg.read === "yes" ? "✔️" : ""}</td>
                <td>{lg.write === "yes" ? "✔️" : ""}</td>
                <td>{lg.speak === "yes" ? "✔️" : ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </PaperSection>


      <PaperField label="1. Do you have any ailments and have you been hospitalised previously? " value={<p>{user?.hospitalised?.status} - {user?.hospitalised?.text}</p>} />
      <PaperField label="2. Do you have any physical disability?" value={<p>{user?.physically_disabled?.status} - {user?.physically_disabled?.text}</p>} />
      <PaperField label="3. Have you been connected with any political activities? Specify:" value={<p>{user?.political_conn?.status} - {user?.political_conn?.text}</p>} />

      {/* Footer */}
      <div className="flex justify-end pt-4 border-t border-gray-300 hidden">
        <button
          type="button"
          onClick={() => setToggle(false)}
          className="px-4 py-2 border border-gray-700 text-sm font-medium text-gray-800 hover:bg-gray-100"
        >
          Back
        </button>
      </div>

      <section className='mt-12 min-h-20 flex flex-col justify-end items-center ml-auto max-w-[30%]'>
        <img src={user.signature || ""} alt="signature" />
        <div className='w-full border'> </div>
        Signaure
      </section>
    </div>
  );
}

// Employee Summary Card
export function EmpCard({ user = {}, setToggle }) {
  const emergencyContact =
    user?.familyDetails?.find(f => f?.emergency) ||
    user?.familyDetails?.[0];

  return (
    <div className="max-w-2xl mx-auto bg-white border border-gray-400 rounded-lg shadow-sm p-2 md:p-6">
      {/* <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 pb-2">
        <img
          src={user?.photo || defaultPhoto}
          alt="Employee"
          className="w-24 h-24 rounded-md object-cover border border-gray-300"
        />

        <div className="flex-1 text-center sm:text-left">
          <h2 className="text-xl font-semibold text-gray-900">
            {[
              user?.firstname,
              user?.middlename,
              user?.lastname
            ].filter(Boolean).join(" ")}
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            {user?.email || "N/A"}
          </p>

          <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-3">
            <span className={`px-3 py-1 rounded text-xs font-medium ${getUserTypeBadge(user?.userType)}`}>
              {user?.userType || "Employee"}
            </span>

            <span className={`px-3 py-1 rounded text-xs font-medium ${user?.active
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
              }`}>
              {user?.active ? "Active" : "Inactive"}
            </span>
          </div>
        </div>
      </div>

      <div className="border-t col-span-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-3 pt-5">
        <Show label="Blood Group" value={user?.bloodGroup} />
        <Show
          label="Age"
          value={
            user?.dob
              ? `${differenceInYears(new Date(), new Date(user.dob))} Years`
              : "N/A"
          }
        />
        <Show
          label="Joining Date"
          value={user?.joiningDate ? dateFormat(user.joiningDate).date : "N/A"}
        />
        <Show
          label="Duty Time"
          value={
            user?.duty?.startTime
              ? `${user.duty.startTime} - ${user?.duty?.endTime}`
              : "N/A"
          }
        />
        <Show label="Department" value={user?.department} />
        <Show
          label="Police Verification"
          value={user?.policeVerification === "notDone" ? "Not Done" : "Done"}
        />
        <Show
          label="Aadhaar Number"
          value={user?.govtIds?.adhaar_number || "N/A"}
          classes='col-span-full'
        />
        <Show label="PAN Number" value={user?.govtIds?.pan_number} classes='col-span-full [&>p:last-child]:uppercase' />
      </div>


      {emergencyContact && (
        <div className="mt-5 p-4 bg-gray-50 border border-gray-200 rounded-md">
          <h4 className="text-sm font-semibold text-gray-700 mb-2">
            Emergency Contact
          </h4>

          <p className="text-sm text-gray-900">
            {emergencyContact?.name} ({emergencyContact?.relation})
          </p>

          <p className="text-sm text-gray-600 mt-1">
            {emergencyContact?.phone}
          </p>
        </div>
      )}

      <div className="mt-6 pt-5 border-t border-gray-200">
        <button
          type="button"
          onClick={() => setToggle(true)}
          className="w-full sm:w-auto px-5 py-2.5 bg-gray-800 hover:bg-gray-700 text-white text-sm font-medium rounded-md transition"
        >
          View Employee Details
        </button>
      </div> */}
    </div>
  );
}

export default EmpCard;