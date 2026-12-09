import { useGetSingleEmp } from '@/hooks/empHooks';
import { dateFormat } from '@/utils/helperfn';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import ModalButton from '../oth/ModalButton';

const formatLocation = (loc) => {
  const coords = loc?.coordinates;
  if (!Array.isArray(coords) || coords.length < 2) return "---";
  const [lng, lat] = coords;
  return `${Number(lat).toFixed(5)}, ${Number(lng).toFixed(5)}`;
};

const formatChangedBy = (person) => {
  if (!person) return "---";
  return [person.firstname, person.middlename, person.lastname]
    .filter(Boolean)
    .join(" ");
};

function EmployeeInfo() {
  const { id } = useParams();
  const [tab, seTab] = useState({ id: "advance", status: true });

  const { data: emp, isPending: empLoading, error } = useGetSingleEmp({ id });

  const tabOptions = ["advance", "attendence", "allowance"];

  return (
    <div className="p-2 sm:p-4 h-full min-h-0 flex flex-col overflow-hidden">
      <h3 className="text-2xl sm:text-3xl font-semibold mx-1 my-2 sm:m-4 shrink-0">
        Employee Details
      </h3>

      {!emp || error ? (
        <div className="text-center mt-16 text-red-600 font-semibold">
          {error || "Employee not found"}
        </div>
      ) : (
        <div className="flex-1 min-h-0 flex flex-col gap-2 sm:gap-3 overflow-hidden">
          {/* Profile Summary */}
          <div className="flex items-center sm:items-start gap-3 sm:gap-6 md:gap-10 shrink-0">
            <img
              src={emp.photo || ""}
              alt="profile pic"
              className="h-24 w-24 sm:h-40 sm:w-40 md:h-52 md:w-52 object-contain shadow rounded shrink-0 bg-base-100"
            />
            <div className="min-w-0 flex-1 space-y-0.5 sm:space-y-1 text-xs sm:text-base">
              <p className="truncate">
                <strong>Name: </strong>
                {[emp?.firstname, emp?.middlename, emp?.lastname]
                  .filter(Boolean)
                  .join(" ")}
              </p>
              <p className="truncate">
                <strong>Role: </strong>
                {emp?.role}
              </p>
              <p className="truncate">
                <strong>DOB: </strong>
                {emp?.dob ? dateFormat(emp.dob)?.date : "---"}
              </p>
              <p className="text-[11px] sm:text-xs text-gray-500 break-all">
                {/* {emp?.dob} */}
              </p>
            </div>
          </div>

          {/* Tabs */}
          <div
            role="tablist"
            className="tabs tabs-box flex-nowrap overflow-x-auto bg-gray-500 p-1.5 sm:p-2 rounded-t-lg shadow-inner shadow-gray-800/60 shrink-0"
          >
            {tabOptions.map((ta) => (
              <a
                key={ta}
                role="tab"
                className={`tab tab-sm sm:tab-md font-medium transition-all capitalize shrink-0 ${tab?.id === ta
                  ? "tab-active bg-gray-100 text-gray-900 shadow-sm"
                  : "text-white shadow-inner shadow-gray-900/70 hover:bg-gray-600"
                  }`}
                onClick={() => seTab({ id: ta, status: true })}
              >
                {ta}
              </a>
            ))}
          </div>
          {/* Active Tab Content */}
          {tab?.id === "attendence" && (
            <EmpAttendenceList records={emp?.attendenceRecords || []} />
          )}
          {tab?.id === "advance" && (
            <EmpAdvanceList records={emp?.advanceRecords || []} />
          )}
          {tab?.id === "allowance" && (
            <EmpAllowanceList records={emp?.salaryDetails || {}} />
          )}

        </div>
      )}
    </div>
  );
}

export default EmployeeInfo


function EmpAttendenceList({ records }) {
  return (
    <div className="flex-1 min-h-0 min-w-0 max-h-full overflow-auto rounded-md bg-base-100">
      <table className="table table-pin-rows w-full min-w-full border border-theme-bg">
        <thead className="sticky top-0 z-20 *:bg-theme-bg-light">
          <tr>
            <th>Date</th>
            <th>CheckIn Time</th>
            <th>CheckOut Time</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {records?.length > 0 ? (
            records.map((record) => {
              const dateLabel =
                dateFormat(record?.createdAt)?.date || "---";

              const checkIn =
                dateFormat(record?.checkInTime)?.time || "---";

              const checkOut =
                dateFormat(record?.checkOutTime)?.time || "---";

              const histories = record?.history || [];

              return (
                <tr key={record._id} className="hover">
                  <td className="whitespace-nowrap">{dateLabel}</td>
                  <td className="whitespace-nowrap">{checkIn}</td>
                  <td className="whitespace-nowrap">{checkOut}</td>
                  <td className="whitespace-nowrap">
                    {record?.status || "---"}
                  </td>

                  <td className="whitespace-nowrap">
                    <ModalButton
                      title="History"
                      btn="btn-success"
                      id={`${record._id}_history`}
                    >
                      <div className="p-1">
                        <h3 className="text-xl font-semibold mb-3">
                          History ({histories.length})
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                          {histories.map((his) => (
                            <div
                              key={his._id}
                              className="card bg-base-100 border border-gray-200 rounded-lg shadow-xs"
                            >
                              <div className="card-body p-3 gap-1.5 text-sm">
                                <p>
                                  <strong>Action:</strong>{" "}
                                  {his?.action || "---"}
                                </p>

                                <p>
                                  <strong>Time:</strong>{" "}
                                  {dateFormat(his?.date)?.time || "---"}
                                </p>

                                <p>
                                  <strong>Reason:</strong>{" "}
                                  {his?.reason || "---"}
                                </p>

                                <p>
                                  <strong>Status:</strong>{" "}
                                  {his?.status || "---"}
                                </p>

                                <p>
                                  <strong>By:</strong>{" "}
                                  {formatChangedBy(his?.changedBy)}
                                </p>

                                <p className="break-words">
                                  <strong>Location:</strong>{" "}
                                  {formatLocation(his?.location)}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </ModalButton>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={5} className="text-center py-8 text-gray-500">
                No attendance records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function EmpAdvanceList({ records }) {
  const totalAdvance = records?.reduce(
    (sum, rec) => sum + (Number(rec?.amount) || 0),
    0
  ) || 0;
  return (
    <div className="flex-1 min-h-0 min-w-0 overflow-auto rounded-md border border-gray-200 bg-base-100">
      <table className="table min-w-full w-full">
        <thead className="sticky top-0 z-10 *:bg-theme-bg-light text-gray-900">
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Note</th>
            <th>Given By</th>
            <th>Image</th>
          </tr>
        </thead>
        <tbody>
          {records?.length > 0 ? (
            records.map((rec, index) => {
              const givenByName = [
                rec?.givenBy?.firstname,
                rec?.givenBy?.middlename,
                rec?.givenBy?.lastname,
              ]
                .filter(Boolean)
                .join(" ");
              const isNearBottom = index >= records.length - 3;


              return (
                <tr key={rec._id} className="hover">
                  <td className="whitespace-nowrap">{dateFormat(rec.date)?.date}</td>
                  <td className="whitespace-nowrap font-medium">{rec.amount}</td>
                  <td>{rec.note || "---"}</td>
                  <td>{givenByName || "---"}</td>
                  <td>
                    {rec?.image ? (
                      <div
                        className={`dropdown dropdown-left ${isNearBottom ? "dropdown-top" : "dropdown-bottom"
                          }`}
                      >
                        <div tabIndex={0} role="button" className="btn btn-sm bg-theme-bg-hard text-white">
                          Show
                        </div>
                        <div
                          tabIndex={-1}
                          className="dropdown-content menu bg-base-100 rounded-box z-30 w-60 p-2 shadow-lg border border-gray-500"
                        >
                          <img
                            src={rec.image}
                            alt={rec.note || "Advance receipt"}
                            className="max-h-72 w-full rounded"
                          />
                        </div>
                      </div>
                    ) : (
                      <span className="text-xs text-gray-400">No image</span>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={5} className="text-center py-8 text-gray-500">
                No advance records found.
              </td>
            </tr>
          )}

        </tbody>
        <tfoot className="sticky bottom-0 z-20 bg-gray-400 text-black font-semibold border-t">
          <tr>
            <td>Total</td>
            <td className="whitespace-nowrap">{totalAdvance}</td>
            <td colSpan={3} />
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

function EmpAllowanceList({ records }) {
  const allowances = records?.allowance || [];

  return (
    <div className="space-y-4 p-2">
      <div>
        <h3 className="text-lg font-semibold mb-2">Salary Details</h3>
        <ul className="list-inside list-disc space-y-1 text-sm">
          <li><strong>ESIC:</strong> {records?.ESIC ?? "---"}</li>
          <li><strong>PT:</strong> {records?.PT ?? "---"}</li>
          <li><strong>UAN:</strong> {records?.UAN ?? "---"}</li>
          <li><strong>Basic Pay:</strong> {records?.basicPay ?? "---"}</li>
          <li><strong>Current Salary:</strong> {records?.currentSalary ?? "---"}</li>
        </ul>
      </div>

      <div className="overflow-x-auto rounded-md border border-gray-200 bg-base-100">
        <div className="grid grid-cols-3 gap-2 bg-gray-200 px-3 py-2 text-sm font-semibold text-gray-900">
          <span>Allowance Name</span>
          <span>Allowance Start Date</span>
          <span>Allowance Amount</span>
        </div>

        {allowances.length > 0 ? (
          <ul className="divide-y divide-gray-200 text-sm">
            {allowances.map((all, idx) => (
              <li
                key={all?._id || idx}
                className="grid grid-cols-3 gap-2 px-3 py-2 items-center"
              >
                <span>{all?.name || "---"}</span>
                <span>{all?.date ? dateFormat(all.date)?.date : "---"}</span>
                <span>{all?.amount ?? "---"}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-3 py-6 text-center text-sm text-gray-500">
            No allowances found.
          </p>
        )}
      </div>
    </div>
  );
}