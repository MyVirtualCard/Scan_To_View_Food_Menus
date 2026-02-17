import { User, MapPin, Home, Building2, Phone, Hash } from "lucide-react";

export default function DeliveryForm({ address, setAddress, errors }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setAddress({ ...address, [name]: value });
  };

  const InputField = ({
    label,
    name,
    value,
    onChange,
    error,
    icon: Icon,
    type = "text",
  }) => (
    <div className="relative w-full">
      {/* Icon */}
      <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />

      {/* Input */}
      <input
        type={type}
        id={name}
        name={name}
        value={value || ""}
        onChange={onChange}
        placeholder=" "
        className={`peer w-full border rounded-lg px-9 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 transition-all ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      />

      {/* Floating Label */}
      <label
        htmlFor={name}
        className="absolute left-9 text-gray-400 text-sm transition-all pointer-events-none select-none
        top-1/2 -translate-y-1/2
        peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm
        peer-focus:top-2 peer-focus:text-xs peer-focus:text-green-600
        peer-[&:not(:placeholder-shown)]:top-2 peer-[&:not(:placeholder-shown)]:text-xs peer-[&:not(:placeholder-shown)]:text-gray-600"
      >
        {label}
      </label>

      {/* Error */}
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );

  return (
    <div className="w-full bg-white rounded-lg mt-4 p-0 border border-gray-200 shadow-sm space-y-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">Delivery</h3>

      {/* First + Last Name */}
      <div className="flex flex-col sm:flex-row gap-3">
        <InputField
          label="First Name"
          name="firstName"
          value={address.firstName}
          onChange={handleChange}
          error={errors.firstName && "Enter a first name"}
          icon={User}
        />
        <InputField
          label="Last Name"
          name="lastName"
          value={address.lastName}
          onChange={handleChange}
          error={errors.lastName && "Enter a last name"}
          icon={User}
        />
      </div>

      {/* Address */}
      <InputField
        label="Street Address"
        name="line1"
        value={address.line1}
        onChange={handleChange}
        error={errors.line1 && "Enter an address"}
        icon={Home}
      />

      {/* Apartment (Optional) */}
      <InputField
        label="Apartment, suite, etc. (optional)"
        name="line2"
        value={address.line2}
        onChange={handleChange}
        icon={Building2}
      />

      {/* City + State */}
      <div className="flex flex-col sm:flex-row gap-3">
        <InputField
          label="City"
          name="city"
          value={address.city}
          onChange={handleChange}
          error={errors.city && "Enter a city"}
          icon={MapPin}
        />
        <InputField
          label="State"
          name="state"
          value={address.state}
          onChange={handleChange}
          error={errors.state && "Enter a state"}
          icon={MapPin}
        />
      </div>

      {/* PIN + Phone */}
      <div className="flex flex-col sm:flex-row gap-3">
        <InputField
          label="PIN Code"
          name="pincode"
          value={address.pincode}
          onChange={handleChange}
          error={errors.pincode && "Enter a ZIP / postal code"}
          icon={Hash}
        />
        <InputField
          label="Phone Number"
          name="phone"
          value={address.phone}
          onChange={handleChange}
          error={errors.phone && "Enter a phone number"}
          icon={Phone}
          type="tel"
        />
      </div>
    </div>
  );
}
