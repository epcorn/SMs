import { useGetMe, useLogout } from "@/hooks/authHooks";
import {
  CircleDollarSign,
  Highlighter,
  LayoutDashboard,
  Library,
  LogOutIcon,
  MapPin,
  Users,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/logo.png";
import { dateFormat } from "@/utils/helperfn";
import InstallButton from "../InstallButton";

const classes = "w-5 h-5 transition-colors";
const links = [
  {
    label: "Dashboard",
    link: "dashboard",
    icon: <LayoutDashboard className={classes} />,
    role: ["admin", "operator"],
  },
  {
    label: "Employee",
    link: "employee",
    icon: <Users className={classes} />,
    role: ["admin", "operator"],
  },
  {
    label: "Mark Attendance",
    link: "attendence",
    icon: <Highlighter className={classes} />,
    role: ["admin", "operator", "employee"],
  },
  {
    label: "Advance",
    link: "advance",
    icon: <CircleDollarSign className={classes} />,
    role: ["admin", "operator"],
  },
  {
    label: "GPS",
    link: "gps",
    icon: <MapPin className={classes} />,
    role: ["admin"],
  },
];

function Sidebar({ children }) {
  const { mutateAsync: logout, isPending: loggingOut } = useLogout();
  const { data: me, isPending } = useGetMe();

  const checkIn = me?.attendenceRecords?.[0]?.checkInTime || null;
  const checkOut = me?.attendenceRecords?.[0]?.checkOutTime || null;
  const totalWorkingHours = me?.attendenceRecords?.[0]?.totalWorkingHours || 0;

  const location = useLocation();
  const activeLocation = location.pathname.replace("/", "");

  const handleLinkClick = () => {
    const drawerCheckbox = document.getElementById("my-drawer-4");
    if (drawerCheckbox) {
      drawerCheckbox.checked = false;
    }
  };

  return (
    <div className="drawer lg:drawer-open h-dvh min-h-0 overflow-hidden">
      <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />

      <div className="drawer-content flex flex-col h-full min-h-0 overflow-hidden">
        <nav className="navbar w-full bg-theme-bg text-theme-text border-b border-theme-bg-hard lg:hidden px-4 justify-between">
          <div className="flex items-center gap-3">
            <label
              htmlFor="my-drawer-4"
              aria-label="Open sidebar"
              className="btn btn-square btn-ghost hover:bg-theme-hover text-theme-text"
            >
              <Library />
            </label>
            <span className="font-bold tracking-wide text-theme-text">
              SMs Menu
            </span>
          </div>
          <div className="ml-auto">
            <InstallButton showLabel={false} />
          </div>
          <div className="ml-5 dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar placeholder"
            >
              <div className="mask mask-hexagon-2 w-10 bg-theme-bg-hard text-white content-center">
                {me?.photo ? (
                  <img alt="User avatar" src={me.photo} />
                ) : (
                  <span className="text-lg uppercase text-center w-full inline-block">
                    {me?.firstname?.slice(0, 1) || "?"}
                  </span>
                )}
              </div>
            </div>

            <div
              tabIndex={0}
              className="dropdown-content z-99 mt-3 w-72 rounded-box border border-base-300 bg-base-100 p-4 text-slate-900 shadow-xl"
            >
              <ProfileDetails
                me={me}
                checkIn={checkIn}
                checkOut={checkOut}
                workingHour={totalWorkingHours}
              />
            </div>
          </div>
        </nav>

        <main className="flex-1 min-h-0 overflow-hidden p-0 w-full bg-white">
          {children}
        </main>
      </div>

      <div className="drawer-side z-9999">
        <label
          htmlFor="my-drawer-4"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>

        <div className="flex min-h-full flex-col justify-between bg-theme-bg text-theme-text w-64 border-r border-theme-bg-hard">
          <div className="w-full">
            <div className="px-5 py-4 bg-theme-bg-hard w-full flex items-center gap-3 border-b border-white/10">
              <div className="relative shrink-0">
                <img
                  src={logo}
                  alt="SMs"
                  className="w-11 h-11 bg-white rounded-full object-cover p-0.5 ring-2 ring-[#f96316]"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="font-extrabold text-xl text-theme-text tracking-wide leading-none">
                    SMs
                  </h3>
                  <span className="w-2 h-2 rounded-full bg-[#f96316]"></span>
                </div>
                <p className="text-[11px] text-theme-text/75 mt-1 truncate">
                  Squad Management System
                </p>
              </div>
            </div>

            {isPending ? (
              <div className="px-3 mt-3">
                <div className="skeleton bg-theme-bg-hard rounded-xl h-20 w-full"></div>
              </div>
            ) : (
              <div className="hidden lg:block w-full px-3 mt-3">
                <div className="relative rounded-2xl overflow-hidden">
                  <div className="pointer-events-none absolute -top-6 -left-6 w-24 h-24 rounded-full bg-sky-300/25 blur-xl"></div>
                  <div className="pointer-events-none absolute -bottom-6 -right-4 w-24 h-24 rounded-full bg-[#f96316]/30 blur-xl"></div>

                  <details
                    open
                    className="relative collapse collapse-arrow rounded-2xl bg-gradient-to-b from-white/[0.16] via-white/[0.08] to-white/[0.04] backdrop-blur-xl backdrop-saturate-150 border border-white/25 shadow-[0_10px_30px_rgba(4,20,34,0.35),inset_0_1px_0_0_rgba(255,255,255,0.4)] text-theme-text transition-all duration-200 hover:from-white/[0.2] hover:to-white/[0.06]"
                  >
                    <summary className="collapse-title min-h-0 px-3 py-2.5 transition-colors">
                      <div className="flex items-center gap-2.5 pr-4">
                        <div className="avatar shrink-0">
                          <div className="mask mask-hexagon-2 w-10 bg-white/20 backdrop-blur-md text-white content-center ring-1 ring-white/40">
                            {me?.photo ? (
                              <img alt="User avatar" src={me.photo} />
                            ) : (
                              <span className="text-lg uppercase text-center w-full inline-block">
                                {me?.firstname?.slice(0, 1) || "?"}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-white drop-shadow-xs">
                            {[me?.firstname, me?.lastname]
                              .filter(Boolean)
                              .join(" ") || "Employee"}
                          </p>
                          <p className="truncate text-xs text-white/75">
                            {me?.email}
                          </p>
                        </div>
                      </div>
                    </summary>

                    <div className="collapse-content px-3 pb-3 text-theme-text">
                      <div className="rounded-xl bg-white/[0.07] backdrop-blur-md border border-white/15 p-2.5 space-y-1.5 text-xs shadow-[inset_0_1px_0_0_rgba(255,255,255,0.18)]">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5 font-medium text-emerald-300">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"></span>
                            <span>Shift Status</span>
                          </div>
                          <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-white/15 border border-white/15 text-white">
                            {checkIn && !checkOut ? "Active" : "Offline"}
                          </span>
                        </div>

                        <div className="border-t border-white/15 pt-1.5 space-y-1">
                          <p className="text-white/95 flex justify-between gap-2">
                            <span className="text-white/65">Check-in</span>
                            <span className="font-medium text-right">
                              {checkIn
                                ? dateFormat(checkIn)?.fullDateAndTime
                                : "No record"}
                            </span>
                          </p>
                          <p className="text-white/95 flex justify-between gap-2">
                            <span className="text-white/65">Check-out</span>
                            <span className="font-medium text-right">
                              {checkOut
                                ? dateFormat(checkOut)?.fullDateAndTime
                                : "---"}
                            </span>
                          </p>
                          {totalWorkingHours ? (
                            <p className="text-white/95 flex justify-between gap-2">
                              <span className="text-white/65">Total hours</span>
                              <span className="font-semibold text-[#f96316]">
                                {totalWorkingHours}
                              </span>
                            </p>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </details>
                </div>
              </div>
            )}

            <ul className="menu w-full px-3 pt-4 pb-2 gap-1.5">
              {links.map((li) => {
                const isActive = activeLocation === li.link;
                if (!li.role.includes(me?.role)) {
                  return null;
                }
                return (
                  <li key={li.link}>
                    <Link
                      to={li.link}
                      onClick={handleLinkClick}
                      className={`flex items-center justify-between py-2.5 px-3.5 rounded-xl transition-all duration-200 font-semibold text-sm ${
                        isActive
                          ? "bg-theme-accent text-white shadow-md shadow-theme-accent/30"
                          : "text-theme-text/85 hover:bg-theme-hover hover:text-white"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={
                            isActive ? "text-white" : "text-theme-text/80"
                          }
                        >
                          {li.icon}
                        </span>
                        <span>{li.label}</span>
                      </div>

                      {li.link === "gps" && (
                        <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded bg-[#f96316] text-white">
                          Live
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}

              <li className="pt-2 mt-1 border-t border-white/10">
                <InstallButton />
              </li>
            </ul>
          </div>

          <div className="p-3 border-t border-white/10 bg-theme-bg-hard/50">
            <button
              className="btn btn-sm h-10 w-full bg-theme-bg-hard hover:bg-[#f96316] text-theme-text hover:text-white border border-white/15 hover:border-[#f96316] rounded-xl flex items-center justify-center gap-2 transition-colors"
              onClick={() => {
                handleLinkClick();
                logout();
              }}
              disabled={loggingOut}
            >
              <LogOutIcon className="w-4 h-4 text-[#f96316] group-hover:text-white" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;

function ProfileDetails({ me, checkIn, checkOut, workingHour }) {
  return (
    <>
      <div className="flex items-center gap-3 border-b border-base-300 pb-3">
        <div className="avatar">
          <div className="mask mask-hexagon-2 w-12">
            <img
              alt="User avatar"
              src={
                me?.photo ||
                "https://res.cloudinary.com/epcorn/image/upload/v1711437894/employee/tmp-1-1711437811427_xkm42n.png"
              }
            />
          </div>
        </div>

        <div className="min-w-0">
          <p className="font-semibold">
            {[me?.firstname, me?.middlename, me?.lastname]
              .filter(Boolean)
              .join(" ") || "Employee"}
          </p>
          <p className="truncate text-sm opacity-70">{me?.email || "N/A"}</p>
        </div>
      </div>

      <div className="space-y-2 pt-3 text-sm">
        <p className="hidden">
          <span className="font-medium">Phone:</span> {me?.phone || "N/A"}
        </p>

        <p>
          <span className="font-medium">Check-in:</span>{" "}
          {checkIn
            ? dateFormat(checkIn)?.fullDateAndTime
            : "No attendance record"}
        </p>

        <p>
          <span className="font-medium">Check-out:</span>{" "}
          {checkOut ? dateFormat(checkOut)?.fullDateAndTime : "---"}
        </p>
        {workingHour ? (
          <p>
            <span className="font-medium">Total hours:</span> {workingHour}
          </p>
        ) : null}
      </div>
    </>
  );
}