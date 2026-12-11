import { useGetSiteQuery } from '@/hooks/siteHooks';
import { Pencil, Trash2Icon } from 'lucide-react';
import { useEffect } from 'react';
import AddSite from './AddSite';
import ModalButton from './ModalButton';

function ShowSites({ show }) {
  const { data: sites, isPending: loading, refetch } = useGetSiteQuery({ enabled: Boolean(show), staleTime: 5000, refetchOnMount: false })

  useEffect(() => {
    const modalElement = document.getElementById("showSiteModal");
    if (!modalElement) return;
    const handleToggle = (event) => {
      if (event.newState === "open") {
        refetch();
      }
    };

    modalElement.addEventListener("toggle", handleToggle);
    return () => modalElement.removeEventListener("toggle", handleToggle);
  }, [refetch]);

  return (
    <div className='w-full min-h-[70dvh] mx-auto'>
      <h3 className='font-bold text-2xl mb-4 text-base-content'>Show Sites</h3>

      {/* daisyUI Card container with border */}
      <div className="overflow-hidden h-full">
        <div className="overflow-x-auto h-full">
          <table className='table table-zebra min-w-3xl w-full h-full border-2 border-theme-bg'>
            {/* Table Header */}
            <thead className='bg-theme-bg-light text-base-content uppercase text-sm tracking-wider'>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Address</th>
                <th>Contract No</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center py-6 text-base-content/60">
                    <span className="loading loading-spinner loading-md"></span>
                  </td>
                </tr>
              ) : sites?.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-6 text-base-content/60">
                    No sites added yet.
                  </td>
                </tr>
              ) : (
                sites?.map((site, idx) => (
                  <tr key={site._id} className="hover">
                    <th className="font-medium">{idx + 1}</th>
                    <td className="font-semibold text-base">{site.name}</td>
                    <td>
                      <p className='max-w-md text-sm text-base-content/80 leading-relaxed whitespace-break-spaces'>{site.address}</p>
                    </td>
                    <td>
                      <span className="badge badge-ghost badge-sm font-semibold">
                        {site.contractNumber || "N/A"}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center gap-2 justify-center">
                        {/* daisyUI Button styling */}
                        <ModalButton
                          id={`editSite-${site._id}`}
                          title={<Pencil className="w-4 h-4" />}
                          btn="btn-square btn-primary btn-sm btn-outline"
                        >
                          <AddSite
                            siteData={site}
                            modalId={`editSite-${site._id}`}
                          />
                        </ModalButton>

                        <button
                          type="button"
                          className="btn btn-sm btn-square btn-outline btn-error tooltip"
                          aria-label="Delete" data-tip='Delete'
                          onClick={() => alert("Sorry! Removing not available")}
                        >
                          <Trash2Icon className="w-4 h-4 text-white" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  )
}

export default ShowSites