import { GoogleMap, LoadScript, Marker, Autocomplete } from "@react-google-maps/api";
import { useState, useRef } from "react";

const libraries = ["places"];

export default function MapSelector({ onAddressSelect }) {
  const [mapCenter, setMapCenter] = useState({
    lat: 11.6643, // default (Salem or your region)
    lng: 78.1460,
  });

  const autocompleteRef = useRef(null);

  const handlePlaceChanged = () => {
    const place = autocompleteRef.current.getPlace();

    if (!place.geometry) return;

    const lat = place.geometry.location.lat();
    const lng = place.geometry.location.lng();

    setMapCenter({ lat, lng });

    const addressComponents = place.address_components;

    const getComponent = (type) =>
      addressComponents.find((comp) =>
        comp.types.includes(type)
      )?.long_name || "";

    onAddressSelect({
      line1: place.name || "",
      city: getComponent("locality"),
      state: getComponent("administrative_area_level_1"),
      pincode: getComponent("postal_code"),
      latitude: lat,
      longitude: lng,
    });
  };

  return (
    <LoadScript
      googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAP_KEY}
      libraries={libraries}
    >
      <div className="space-y-4">
        <Autocomplete
          onLoad={(ref) => (autocompleteRef.current = ref)}
          onPlaceChanged={handlePlaceChanged}
        >
          <input
            type="text"
            placeholder="Search location..."
            className="w-full border border-gray-300 p-2"
          />
        </Autocomplete>

        <GoogleMap
          center={mapCenter}
          zoom={15}
          mapContainerStyle={{ width: "100%", height: "300px" }}
        >
          <Marker position={mapCenter} />
        </GoogleMap>
      </div>
    </LoadScript>
  );
}