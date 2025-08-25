export const uploadLogoToCloudinary = async (base64) => {
  const formData = new FormData();
  formData.append("file", base64);
  formData.append("upload_preset", "zap_dine_unsigned"); // set this in Cloudinary settings
  formData.append("cloud_name", "dzhpz3jok");

  try {
    const res = await fetch("https://api.cloudinary.com/v1_1/dzhpz3jok/image/upload", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    return data.secure_url;
  } catch (err) {
    console.error("Upload failed:", err);
    return null;
  }
};
