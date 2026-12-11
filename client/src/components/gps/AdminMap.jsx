
import { useEffect, useRef, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapPin } from "lucide-react";
import useAuthStore from "@/store/authStore";

const customIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

function getLatLng(coords) {
  if (!Array.isArray(coords) || coords.length < 2) return null;

  const [a, b] = coords.map(Number);

  if (!Number.isFinite(a) || !Number.isFinite(b) || (a === 0 && b === 0))
    return null;

  return Math.abs(a) > Math.abs(b) ? [b, a] : [a, b];
}

function MapRecenter({ coords }) {
  const map = useMap();
  const isFirstMount = useRef(true);

  useEffect(() => {
    if (!coords) return;

    if (isFirstMount.current) {
      isFirstMount.current = false;
      map.setView(coords, 17);
    } else {
      map.flyTo(coords, 17, { duration: 0.8 });
    }
  }, [coords, map]);

  return null;
}


function CurrentLocationButton() {
  const map = useMap();
  const [loading, setLoading] = useState(false);


  const locateMe = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported.");
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        map.flyTo([latitude, longitude], 17, {
          animate: true,
          duration: 0.8,
        });

        setLoading(false);
      },
      (error) => {
        console.error("Location Error:", error);
        setLoading(false);
        alert("Unable to get location. Please try again.");
      },
      {
        enableHighAccuracy: false,
        timeout: 8000,
        maximumAge: 60000,
      }
    );
  };

  return (
    <div className="leaflet-top leaflet-right">
      <div className="leaflet-control mt-2 mr-2">
        <button
          type="button"
          onClick={locateMe}
          className="flex items-center gap-2 rounded-lg bg-white px-3 py-2
          text-sm font-medium text-gray-700 shadow-md border border-gray-300
          hover:bg-gray-100"
        >
          <MapPin size={18} className="text-blue-600" />
          {loading ? "Locating..." : "My Location"}
        </button>
      </div>
    </div>
  );
}


function AdminMap({ users = [], focusCoords = null }) {
  const user = useAuthStore((state) => state.user);

  const validUsers = users
    .map((u) => ({
      ...u,
      latLng: getLatLng(u?.location?.coordinates),
    }))
    .filter((u) => u.latLng !== null);

  const focusedLatLng = getLatLng(focusCoords);

  const defaultCenter =
    focusedLatLng ||
    validUsers.find((v) => v?._id === user?.user?.id)?.latLng ||
    [19.087253265137363, 72.83664052157714];

  return (
    <div className="w-full h-[80vh] z-1 rounded-2xl overflow-hidden border border-base-300 shadow-xs">
      <MapContainer
        center={defaultCenter}
        zoom={focusedLatLng ? 17 : 15}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapRecenter coords={focusedLatLng} />
        <CurrentLocationButton />

        {focusedLatLng && (
          <Marker position={focusedLatLng} icon={customIcon}>
            <Popup>
              <strong>Selected History Location</strong>
              <br />
              {focusedLatLng.join(", ")}
            </Popup>
          </Marker>
        )}

        {validUsers.map((u) => (
          <Marker key={u._id} position={u.latLng} icon={customIcon}>
            <Popup>
              <strong>
                {u.firstname
                  ? `${u.firstname} ${u.lastname || ""}`
                  : u.name || "Employee"}
              </strong>
              <br />
              Last active: {new Date(u.updatedAt).toLocaleTimeString()}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default AdminMap;
