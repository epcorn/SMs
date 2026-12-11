import AdminMap from "@/components/gps/AdminMap";
import { useGetAllUsers } from "@/hooks/empHooks";
import { useParams } from "react-router-dom";

function GPS() {
  const { id } = useParams()
  const targetCoordinates = id ? id.split(",").map(Number) : null;

  const { data: users } = useGetAllUsers({
    page: 1,
    limit: 70,
  });



  return (
    <div>
      <AdminMap users={users?.data} focusCoords={targetCoordinates} />
    </div>
  );
}

export default GPS;
