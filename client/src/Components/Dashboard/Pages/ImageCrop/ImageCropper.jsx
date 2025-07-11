import React, { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import getCroppedImg from "./imageCrop";
import { Button } from "@/components/ui/button";

const ImageCropper = ({ image, onCropped }) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const onCropComplete = useCallback((_, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);

  const cropImage = async () => {
    const croppedImage = await getCroppedImg(image, croppedAreaPixels);
    onCropped(croppedImage);
  };

  return (
    <div className="relative h-[400px] w-full">
      <Cropper
        image={image}
        crop={crop}
        zoom={zoom}
        aspect={1} // 1 = square, 16/9 = wide
        onCropChange={setCrop}
        onZoomChange={setZoom}
        onCropComplete={onCropComplete}
      />
      <Button onClick={cropImage} className="absolute bottom-2 right-2">Crop & Upload</Button>
    </div>
  );
};

export default ImageCropper;
