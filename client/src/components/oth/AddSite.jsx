
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
  MapContainer,
  Marker,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import { MapPin } from "lucide-react";
import toast from "react-hot-toast";

import "leaflet/dist/leaflet.css";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

import InputField from "../form/InputField";
import {
  useCreateSiteMutation,
  useUpdateSiteMutation,
} from "@/hooks/siteHooks";

const DEFAULT_COORDS = { lat: 19.1136, lng: 72.8697 };

const icon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function MapEvents({ setCoordinates }) {
  useMapEvents({
    click(e) {
      setCoordinates({
        lat: Number(e.latlng.lat.toFixed(6)),
        lng: Number(e.latlng.lng.toFixed(6)),
      });
    },
  });

  return null;
}

function MapRecenter({ coords }) {
  const map = useMap();

  useEffect(() => {
    map.flyTo([coords.lat, coords.lng], 15, { duration: 0.5 });
  }, [coords, map]);

  return null;
}

function AddSite({ siteData, modalId = "addSiteModal" }) {
  const isEditing = Boolean(siteData?._id);
console.log(siteData)
  const [coordinates, setCoordinates] = useState(DEFAULT_COORDS);
  const [locating, setLocating] = useState(false);

  const { mutateAsync: createSite, isPending: creating } =
    useCreateSiteMutation();

  const { mutateAsync: updateSite, isPending: updating } =
    useUpdateSiteMutation();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      contractNumber: "",
      address: "",
      coords: {
        latitude: DEFAULT_COORDS.lat,
        longitude: DEFAULT_COORDS.lng,
      },
    },
  });

  // Prefill form for editing
  useEffect(() => {
    const [lng, lat] = siteData?.location?.coordinates || [
      DEFAULT_COORDS.lng,
      DEFAULT_COORDS.lat,
    ];

    const coords = {
      lat: Number(lat),
      lng: Number(lng),
    };

    setCoordinates(coords);

    reset({
      name: siteData?.name || "",
      contractNumber: siteData?.contractNumber || "",
      address: siteData?.address || "",
      coords: {
        latitude: coords.lat,
        longitude: coords.lng,
      },
    });
  }, [siteData, reset]);

  // Sync manually entered coordinates with map
  const latitude = watch("coords.latitude");
  const longitude = watch("coords.longitude");

  useEffect(() => {
    const lat = Number(latitude);
    const lng = Number(longitude);

    if (
      Number.isFinite(lat) &&
      Number.isFinite(lng) &&
      lat >= -90 &&
      lat <= 90 &&
      lng >= -180 &&
      lng <= 180
    ) {
      setCoordinates({ lat, lng });
    }
  }, [latitude, longitude]);

  // Update coordinates everywhere
  const updateCoordinates = (coords) => {
    setCoordinates(coords);
    setValue("coords.latitude", coords.lat, { shouldDirty: true });
    setValue("coords.longitude", coords.lng, { shouldDirty: true });
  };

  // Current location
  const handleAutoLocate = () => {
    if (!navigator.geolocation) {
      return toast.error("Geolocation not supported.");
    }

    setLocating(true);

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        updateCoordinates({
          lat: Number(coords.latitude.toFixed(6)),
          lng: Number(coords.longitude.toFixed(6)),
        });

        setLocating(false);
        toast.success("Location detected!");
      },
      (error) => {
        setLocating(false);
        toast.error(
          error.code === 1
            ? "Location permission denied."
            : error.code === 2
              ? "Location unavailable."
              : "Location timed out. Try again."
        );
      },
      {
        enableHighAccuracy: false,
        timeout: 8000,
        maximumAge: 60000,
      }
    );
  };

  // Submit form
  const submit = async (data) => {
    const payload = {
      name: data.name,
      contractNumber: data.contractNumber,
      address: data.address,
      location: {
        type: "Point",
        coordinates: [coordinates.lng, coordinates.lat],
      },
    };

    try {
      const res = isEditing
        ? await updateSite({ id: siteData?._id, ...payload })
        : await createSite(payload);

      document.getElementById(modalId)?.hidePopover();

      toast.success(
        res?.msg || (isEditing ? "Site updated!" : "Site added!")
      );
    } catch (error) {
      toast.error(
        error?.response?.data?.msg || error?.message || "Something went wrong."
      );
    }
  };

  const saving = creating || updating;

  return (
    <>
      <h3 className="text-2xl font-semibold text-center my-4">
        {isEditing ? "Edit Site" : "Add New Site"}
      </h3>

      <form onSubmit={handleSubmit(submit)}>
        <div className="grid gap-3 p-5 pt-0">
          <InputField
            label="Site Name"
            name="name"
            register={register}
            error={errors}
          />

          <InputField
            label="Contract Number"
            name="contractNumber"
            register={register}
            error={errors}
          />

          <InputField
            label="Address"
            name="address"
            register={register}
            error={errors}
          />

          <div className="border border-base-300 rounded-lg p-3">
            <h4 className="font-semibold mb-3">Site Location</h4>

            <div className="grid grid-cols-2 gap-3">
              <InputField
                label="Latitude"
                name="coords.latitude"
                register={register}
                error={errors}
              />

              <InputField
                label="Longitude"
                name="coords.longitude"
                register={register}
                error={errors}
              />
            </div>

            <button
              type="button"
              onClick={handleAutoLocate}
              disabled={locating}
              className="btn btn-neutral btn-sm my-3"
            >
              <MapPin size={16} />
              {locating ? "Locating..." : "Current Location"}
            </button>

            <div className="h-64 rounded-md overflow-hidden border border-base-300 relative">
              <span className="absolute top-2 right-2 z-[1000] bg-white text-gray-700 text-xs p-2 rounded shadow">
                Click map to adjust location
              </span>

              <MapContainer
                center={[coordinates.lat, coordinates.lng]}
                zoom={15}
                style={{ height: "100%", width: "100%" }}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution="&copy; OpenStreetMap contributors"
                />

                <MapEvents setCoordinates={updateCoordinates} />
                <MapRecenter coords={coordinates} />

                <Marker
                  position={[coordinates.lat, coordinates.lng]}
                  icon={icon}
                />
              </MapContainer>
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="btn btn-info btn-block mt-3"
          >
            {saving
              ? "Saving..."
              : isEditing
                ? "Update Site"
                : "Add Site"}
          </button>
        </div>
      </form>
    </>
  );
}

export default AddSite;
