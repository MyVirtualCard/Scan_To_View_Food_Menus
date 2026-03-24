import React from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, ChevronDown } from "lucide-react";

const DeliveryLocation = ({ addresses = [] }) => {
  const navigate = useNavigate();

  const defaultAddress =
    addresses.find((addr) => addr.isDefault && !addr.isDeleted) || addresses[0];

  const shortAddress = defaultAddress
    ? [defaultAddress.line2, defaultAddress.city]
        .filter(Boolean)
        .join(", ")
    : "Select your delivery address";

  const labelText = defaultAddress?.label
    ? `Deliver to ${defaultAddress.label}`
    : "Select Location";

  const handleNavigate = () => {
    navigate("/client-admin-panel"); // change this route to your actual address/settings page
  };

  return (
    <button
      onClick={handleNavigate}
      className="mt-2 flex flex-col items-start text-left"
    >
      <div className="flex items-center gap-1 text-[12px] font-medium text-white/95">
        <MapPin className="h-3.5 w-3.5 shrink-0" />
        <span className="truncate max-w-[180px]">{labelText}</span>
        <ChevronDown className="h-3.5 w-3.5 shrink-0" />
      </div>

      <p className="mt-1 max-w-[220px] truncate text-[10px] leading-tight text-white/75">
        {shortAddress}
      </p>
    </button>
  );
};

export default DeliveryLocation;